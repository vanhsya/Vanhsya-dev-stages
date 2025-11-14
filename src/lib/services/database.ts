// Database service for Vanhsya backend
import { logger } from './logger';
import { DatabaseConfig } from '../database/config';
import { Repository, Repository } from '../database/repositories';
import {
  checkDatabaseHealth,
  getPostgreSQLPool,
  getMongoDatabase,
  closeDatabaseConnections
} from '../database/config';
import { migrationManager } from '../database/config';

export interface DatabaseServiceConfig {
  primary: 'postgresql' | 'mongodb';
  fallback?: 'postgresql' | 'mongodb';
  enableMigrations?: boolean;
}

export class DatabaseService {
  private config: DatabaseServiceConfig;
  private primaryDb: unknown = null;
  private repository: Repository| null = null;
  private isInitialized: boolean = false;

  constructor(config: DatabaseServiceConfig) {
    this.config = config;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    try {
      logger.info('Initializing database service', {
        service: 'database',
        metadata: { 
          primary: this.config.primary,
          fallback: this.config.fallback
        }
      });

      // Try to connect to primary database
      await this.connectPrimary();
      
      // Initialize repository factory if PostgreSQL is connected
      if (this.primaryDb && this.config.primary === 'postgresql') {
        this.repository= new Repository(this.primaryDb);
        
        // Run migrations if enabled
        if (this.config.enableMigrations) {
          await this.runMigrations();
        }
      }

      // Perform health check
      const health = await checkDatabaseHealth();
      
      logger.info('Database service initialized successfully', {
        service: 'database',
        metadata: { 
          primary: this.config.primary,
          health: health
        }
      });

      this.isInitialized = true;

    } catch (error) {
      logger.error('Failed to initialize database service', {
        service: 'database',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  private async connectPrimary(): Promise<void> {
    const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    const mongoUrl = process.env.MONGODB_URL;

    if (this.config.primary === 'postgresql') {
      if (!databaseUrl) {
        throw new Error('PostgreSQL URL not configured');
      }
      
      try {
        const pgPool = getPostgreSQLPool();
        if (!pgPool) {
          throw new Error('PostgreSQL driver not installed or connection failed');
        }

        // Test connection
        const client = await pgPool.connect();
        await client.query('SELECT 1');
        client.release();

        this.primaryDb = pgPool;
        
      } catch (error) {
        logger.error('PostgreSQL connection failed', {
          service: 'database',
          error: error instanceof Error ? error : new Error(String(error))
        });
        throw error;
      }
    }

    if (this.config.primary === 'mongodb') {
      if (!mongoUrl) {
        throw new Error('MongoDB URL not configured');
      }

      try {
        const db = await getMongoDatabase();
        if (!db) {
          throw new Error('MongoDB driver not installed or connection failed');
        }

        // Test connection
        await db.admin().ping();
        
        this.primaryDb = db;
        
      } catch (error) {
        logger.error('MongoDB connection failed', {
          service: 'database',
          error: error instanceof Error ? error : new Error(String(error))
        });
        throw error;
      }
    }
  }

  private async runMigrations(): Promise<void> {
    if (!this.repository) {
      return;
    }

    try {
      await migrationManager.runMigrations();
      logger.info('Database migrations completed', { service: 'database' });
    } catch (error) {
      logger.error('Database migrations failed', {
        service: 'database',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  getRepository(): Repository| null {
    if (!this.isInitialized) {
      throw new Error('Database service not initialized. Call initialize() first.');
    }
    return this.repository;
  }

  getDatabase(): unknown {
    if (!this.isInitialized) {
      throw new Error('Database service not initialized. Call initialize() first.');
    }
    return this.primaryDb;
  }

  async health(): Promise<{
    status: 'healthy' | 'degraded' | 'unhealthy';
    primary: boolean;
    fallback: boolean;
    responseTime: number;
    errors: string[];
  }> {
    const startTime = Date.now();
    
    try {
      const health = await checkDatabaseHealth();
      const responseTime = Date.now() - startTime;

      const isHealthy = health.postgresql || health.mongodb;
      const status = health.errors.length > 0 ? 
        (health.errors.length > 1 ? 'unhealthy' : 'degraded') : 
        'healthy';

      return {
        status,
        primary: health.postgresql || health.mongodb,
        fallback: !!this.config.fallback,
        responseTime,
        errors: health.errors
      };

    } catch (error) {
      const responseTime = Date.now() - startTime;
      
      return {
        status: 'unhealthy',
        primary: false,
        fallback: false,
        responseTime,
        errors: [error instanceof Error ? error.message : 'Health check failed']
      };
    }
  }

  async close(): Promise<void> {
    try {
      await closeDatabaseConnections();
      this.isInitialized = false;
      logger.info('Database service closed', { service: 'database' });
    } catch (error) {
      logger.error('Failed to close database service', {
        service: 'database',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  // Helper methods for common database operations
  async query<T = any>(query: string, params?: unknown[]): Promise<T[]> {
    if (!this.primaryDb) {
      throw new Error('Database not connected');
    }

    try {
      const result = await this.primaryDb.query(query, params);
      return result.rows || [];
    } catch (error) {
      logger.error('Database query failed', {
        service: 'database',
        error: error instanceof Error ? error : new Error(String(error)),
        metadata: {
          query,
          params
        }
      });
      throw error;
    }
  }

  async insert<T = any>(table: string, data: Record<string, any>): Promise<T> {
    const columns = Object.keys(data).join(', ');
    const placeholders = Object.keys(data).map((_, i) => `$${i + 1}`).join(', ');
    const values = Object.values(data);

    const query = `
      INSERT INTO ${table} (${columns})
      VALUES (${placeholders})
      RETURNING *
    `;

    const result = await this.query(query, values);
    return result[0] as T;
  }

  async update<T = any>(
    table: string, 
    id: string, 
    data: Partial<Record<string, any>>
  ): Promise<T | null> {
    const updates = Object.keys(data).filter(key => key !== 'id');
    if (updates.length === 0) {
      return null;
    }

    const setClause = updates.map((key, i) => `${key} = $${i + 2}`).join(', ');
    const values = [id, ...updates.map(key => data[key])];

    const query = `
      UPDATE ${table} 
      SET ${setClause}, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;

    const result = await this.query(query, values);
    return result[0] as T || null;
  }

  async findById<T = any>(table: string, id: string): Promise<T | null> {
    const query = `SELECT * FROM ${table} WHERE id = $1 LIMIT 1`;
    const result = await this.query(query, [id]);
    return result[0] as T || null;
  }

  async delete(table: string, id: string): Promise<boolean> {
    const query = `DELETE FROM ${table} WHERE id = $1`;
    const result = await this.query(query, [id]);
    return result.length > 0;
  }

  async count(table: string, whereClause?: string, params?: unknown[]): Promise<number> {
    let query = `SELECT COUNT(*) as count FROM ${table}`;
    if (whereClause) {
      query += ` WHERE ${whereClause}`;
    }
    
    const result = await this.query(query, params);
    return parseInt(result[0]?.count || '0');
  }
}

// Database service factory
export class DatabaseService{
  private static instance: DatabaseService | null = null;

  static async create(config?: DatabaseServiceConfig): Promise<DatabaseService> {
    const serviceConfig = config || {
      primary: 'postgresql' as const,
      fallback: 'mongodb' as const,
      enableMigrations: true
    };

    const service = new DatabaseService(serviceConfig);
    await service.initialize();
    
    return service;
  }

  static async getInstance(): Promise<DatabaseService> {
    if (!this.instance) {
      this.instance = await this.create();
    }
    return this.instance;
  }

  static async reset(): Promise<void> {
    if (this.instance) {
      await this.instance.close();
      this.instance = null;
    }
  }
}

// Export default instance
export let databaseService: DatabaseService | null = null;

export async function getDatabaseService(): Promise<DatabaseService> {
  if (!databaseService) {
    databaseService = await DatabaseService.getInstance();
  }
  return databaseService;
}

// Database utilities for common operations
export class DatabaseUtils {
  static async saveContactSubmission(data: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
    source: string;
  }) {
    const db = await getDatabaseService();
    return db.insert('contact_submissions', {
      ...data,
      status: 'new',
      priority: 'medium'
    });
  }

  static async saveEligibilityAssessment(data: {
    sessionId: string;
    country: string;
    age: number;
    education: string;
    workExperience: number;
    language: unknown;
    funds: number;
    score: number;
    recommendations: string[];
  }) {
    const db = await getDatabaseService();
    return db.insert('eligibility_assessments', data);
  }

  static async saveAnalyticsEvent(data: {
    event: string;
    sessionId: string;
    page: string;
    properties: Record<string, any>;
    userId?: string;
  }) {
    const db = await getDatabaseService();
    return db.insert('analytics_events', data);
  }

  static async saveSystemLog(data: {
    level: string;
    message: string;
    service: string;
    userId?: string;
    sessionId?: string;
    error?: unknown;
    metadata?: Record<string, any>;
  }) {
    const db = await getDatabaseService();
    return db.insert('system_logs', data);
  }
}