// Database configuration for Vanhsya application
// Note: Install required packages: npm install pg mongodb @types/pg

// Database configuration interface
import { logger } from '@/lib/services/logger';
export interface DatabaseConfig {
  type: 'postgresql' | 'mongodb' | 'sqlite';
  url: string;
  options?: Record<string, any>;
}

// PostgreSQL connection pool (requires 'pg' package)
let pgPool: any = null;

export function getPostgreSQLPool(): any {
  if (!pgPool && typeof window === 'undefined') {
    try {
      // Dynamic import to avoid build errors when packages aren't installed
      const pg = eval('require')('pg');
      const { Pool } = pg;
      
      pgPool = new Pool({
        connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
      });

      pgPool.on('error', (err: any) => {
        logger.error('PostgreSQL pool error', { error: err as Error });
      });
    } catch (error) {
      logger.warn('PostgreSQL package not installed', {
        metadata: { instruction: 'npm install pg @types/pg' },
      });
      return null;
    }
  }
  return pgPool;
}

// MongoDB connection (requires 'mongodb' package)
let mongoClient: any = null;
let mongoDb: any = null;

export async function getMongoDatabase(): Promise<any> {
  if (!mongoDb && typeof window === 'undefined') {
    try {
      // Dynamic import to avoid build errors when packages aren't installed
      const mongodb = eval('require')('mongodb');
      const { MongoClient } = mongodb;
      
      const mongoUrl = process.env.MONGODB_URL || process.env.MONGO_URL;
      if (!mongoUrl) {
        throw new Error('MongoDB URL not configured');
      }

      mongoClient = new MongoClient(mongoUrl, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });

      await mongoClient.connect();
      mongoDb = mongoClient.db(process.env.MONGODB_DB_NAME || 'vanhsya');
    } catch (error) {
      logger.warn('MongoDB package not installed or connection failed', {
        metadata: { instruction: 'npm install mongodb' },
        error: error as Error,
      });
      throw error;
    }
  }
  return mongoDb;
}

// Database health check
export async function checkDatabaseHealth(): Promise<{
  postgresql: boolean;
  mongodb: boolean;
  errors: string[];
}> {
  const errors: string[] = [];
  let postgresql = false;
  let mongodb = false;

  // Check PostgreSQL
  try {
    const pool = getPostgreSQLPool();
    if (pool) {
      const client = await pool.connect();
      await client.query('SELECT 1');
      client.release();
      postgresql = true;
    }
  } catch (error) {
    errors.push(`PostgreSQL: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  // Check MongoDB
  try {
    const db = await getMongoDatabase();
    if (db) {
      await db.admin().ping();
      mongodb = true;
    }
  } catch (error) {
    errors.push(`MongoDB: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  return { postgresql, mongodb, errors };
}

// Graceful shutdown
export async function closeDatabaseConnections(): Promise<void> {
  const promises: Promise<void>[] = [];

  if (pgPool) {
    promises.push(pgPool.end());
  }

  if (mongoClient) {
    promises.push(mongoClient.close());
  }

  await Promise.all(promises);
}

// Database migration utilities
export interface Migration {
  id: string;
  name: string;
  up: () => Promise<void>;
  down: () => Promise<void>;
}

export class MigrationManager {
  private migrations: Migration[] = [];

  addMigration(migration: Migration): void {
    this.migrations.push(migration);
  }

  async runMigrations(): Promise<void> {
    const pool = getPostgreSQLPool();
    if (!pool) {
      logger.warn('PostgreSQL not available for migrations');
      return;
    }
    
    // Create migrations table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Get executed migrations
    const result = await pool.query('SELECT id FROM migrations');
    const executedMigrations = new Set(result.rows.map((row: any) => row.id));

    // Run pending migrations
    for (const migration of this.migrations) {
      if (!executedMigrations.has(migration.id)) {
        logger.info('Running migration', { metadata: { id: migration.id, name: migration.name } });
        await migration.up();
        await pool.query(
          'INSERT INTO migrations (id, name) VALUES ($1, $2)',
          [migration.id, migration.name]
        );
        logger.info('Migration completed', { metadata: { id: migration.id, name: migration.name } });
      }
    }
  }
}

export const migrationManager = new MigrationManager();
