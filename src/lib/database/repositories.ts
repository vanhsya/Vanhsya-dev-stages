// Repository pattern for database operations
import { 
  User, 
  ContactSubmission, 
  EligibilityAssessment, 
  DocumentChecklist, 
  ScamVerification,
  ChatSession,
  Testimonial,
  AnalyticsEvent,
  ServiceInquiry,
  SystemLog
} from './models';

// Base repository interface
export interface BaseRepository<T> {
  create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T>;
  findById(id: string): Promise<T | null>;
  findMany(filters?: Record<string, any>, limit?: number, offset?: number): Promise<T[]>;
  update(id: string, data: Partial<T>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
  count(filters?: Record<string, any>): Promise<number>;
}

// Generic repository implementation
export class Repository<T extends { id: string }> implements BaseRepository<T> {
  constructor(
    private tableName: string,
    protected db: any // Database connection
  ) {}

  async create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T> {
    try {
      const columns = Object.keys(data).join(', ');
      const placeholders = Object.keys(data).map((_, i) => `$${i + 1}`).join(', ');
      const values = Object.values(data);

      const query = `
        INSERT INTO ${this.tableName} (${columns})
        VALUES (${placeholders})
        RETURNING *
      `;

      const result = await this.db.query(query, values);
      return this.mapRowToEntity(result.rows[0]);
    } catch (error) {
      throw new Error(`Failed to create ${this.tableName}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findById(id: string): Promise<T | null> {
    try {
      const query = `SELECT * FROM ${this.tableName} WHERE id = $1`;
      const result = await this.db.query(query, [id]);
      
      if (result.rows.length === 0) {
        return null;
      }

      return this.mapRowToEntity(result.rows[0]);
    } catch (error) {
      throw new Error(`Failed to find ${this.tableName} by id: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findMany(
    filters: Record<string, any> = {}, 
    limit: number = 50, 
    offset: number = 0
  ): Promise<T[]> {
    try {
      let query = `SELECT * FROM ${this.tableName}`;
      const values: any[] = [];
      let paramCount = 0;

      if (Object.keys(filters).length > 0) {
        const conditions = Object.keys(filters).map(key => {
          paramCount++;
          values.push(filters[key]);
          return `${key} = $${paramCount}`;
        });
        query += ` WHERE ${conditions.join(' AND ')}`;
      }

      query += ` ORDER BY created_at DESC LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}`;
      values.push(limit, offset);

      const result = await this.db.query(query, values);
      return result.rows.map((row: any) => this.mapRowToEntity(row));
    } catch (error) {
      throw new Error(`Failed to find ${this.tableName}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async update(id: string, data: Partial<T>): Promise<T | null> {
    try {
      const updates = Object.keys(data).filter(key => key !== 'id');
      if (updates.length === 0) {
        return this.findById(id);
      }

      const setClause = updates.map((key, i) => `${key} = $${i + 2}`).join(', ');
      const values = [id, ...updates.map(key => (data as any)[key])];

      const query = `
        UPDATE ${this.tableName} 
        SET ${setClause}, updated_at = CURRENT_TIMESTAMP
        WHERE id = $1
        RETURNING *
      `;

      const result = await this.db.query(query, values);
      
      if (result.rows.length === 0) {
        return null;
      }

      return this.mapRowToEntity(result.rows[0]);
    } catch (error) {
      throw new Error(`Failed to update ${this.tableName}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const query = `DELETE FROM ${this.tableName} WHERE id = $1`;
      const result = await this.db.query(query, [id]);
      return result.rowCount > 0;
    } catch (error) {
      throw new Error(`Failed to delete ${this.tableName}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async count(filters: Record<string, any> = {}): Promise<number> {
    try {
      let query = `SELECT COUNT(*) FROM ${this.tableName}`;
      const values: any[] = [];
      let paramCount = 0;

      if (Object.keys(filters).length > 0) {
        const conditions = Object.keys(filters).map(key => {
          paramCount++;
          values.push(filters[key]);
          return `${key} = $${paramCount}`;
        });
        query += ` WHERE ${conditions.join(' AND ')}`;
      }

      const result = await this.db.query(query, values);
      return parseInt(result.rows[0].count);
    } catch (error) {
      throw new Error(`Failed to count ${this.tableName}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  protected mapRowToEntity(row: any): T {
    // Convert snake_case to camelCase and handle JSON fields
    const entity: any = {};
    
    for (const [key, value] of Object.entries(row)) {
      const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
      entity[camelKey] = value;
    }

    return entity as T;
  }
}

// Specialized repositories with custom methods
export class UserRepository extends Repository<User> {
  constructor(db: any) {
    super('users', db);
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const query = 'SELECT * FROM users WHERE email = $1';
      const result = await this.db.query(query, [email]);
      
      if (result.rows.length === 0) {
        return null;
      }

      return this.mapRowToEntity(result.rows[0]);
    } catch (error) {
      throw new Error(`Failed to find user by email: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findActiveUsers(limit: number = 50): Promise<User[]> {
    return this.findMany({ is_active: true }, limit);
  }
}

export class ContactRepository extends Repository<ContactSubmission> {
  constructor(db: any) {
    super('contact_submissions', db);
  }

  async findByStatus(status: string, limit: number = 50): Promise<ContactSubmission[]> {
    return this.findMany({ status }, limit);
  }

  async findPendingContacts(): Promise<ContactSubmission[]> {
    return this.findMany({ status: 'new' }, 100);
  }

  async assignToAgent(id: string, agentId: string): Promise<ContactSubmission | null> {
    return this.update(id, { 
      assignedTo: agentId, 
      status: 'in_progress' 
    } as Partial<ContactSubmission>);
  }
}

export class EligibilityRepository extends Repository<EligibilityAssessment> {
  constructor(db: any) {
    super('eligibility_assessments', db);
  }

  async findBySessionId(sessionId: string): Promise<EligibilityAssessment[]> {
    return this.findMany({ session_id: sessionId });
  }

  async findByCountry(country: string, limit: number = 100): Promise<EligibilityAssessment[]> {
    return this.findMany({ country }, limit);
  }

  async getAverageScoreByCountry(country: string): Promise<number> {
    try {
      const query = 'SELECT AVG(score) as avg_score FROM eligibility_assessments WHERE country = $1';
      const result = await this.db.query(query, [country]);
      return parseFloat(result.rows[0].avg_score) || 0;
    } catch (error) {
      throw new Error(`Failed to get average score: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export class ScamRepository extends Repository<ScamVerification> {
  constructor(db: any) {
    super('scam_verifications', db);
  }

  async findByContent(content: string): Promise<ScamVerification | null> {
    try {
      const query = 'SELECT * FROM scam_verifications WHERE content = $1 ORDER BY created_at DESC LIMIT 1';
      const result = await this.db.query(query, [content]);
      
      if (result.rows.length === 0) {
        return null;
      }

      return this.mapRowToEntity(result.rows[0]);
    } catch (error) {
      throw new Error(`Failed to find scam verification: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findHighRiskItems(limit: number = 50): Promise<ScamVerification[]> {
    try {
      const query = `
        SELECT * FROM scam_verifications 
        WHERE risk_level IN ('high', 'critical') 
        ORDER BY created_at DESC 
        LIMIT $1
      `;
      const result = await this.db.query(query, [limit]);
      return result.rows.map((row: any) => this.mapRowToEntity(row));
    } catch (error) {
      throw new Error(`Failed to find high risk items: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export class TestimonialRepository extends Repository<Testimonial> {
  constructor(db: any) {
    super('testimonials', db);
  }

  async findPublished(limit: number = 50): Promise<Testimonial[]> {
    return this.findMany({ is_published: true }, limit);
  }

  async findByService(service: string, limit: number = 20): Promise<Testimonial[]> {
    return this.findMany({ service, is_published: true }, limit);
  }

  async findPendingVerification(): Promise<Testimonial[]> {
    return this.findMany({ is_verified: false, is_published: false });
  }
}

export class AnalyticsRepository extends Repository<AnalyticsEvent> {
  constructor(db: any) {
    super('analytics_events', db);
  }

  async findByEvent(event: string, startDate?: Date, endDate?: Date): Promise<AnalyticsEvent[]> {
    try {
      let query = 'SELECT * FROM analytics_events WHERE event = $1';
      const values: any[] = [event];
      let paramCount = 1;

      if (startDate) {
        paramCount++;
        query += ` AND timestamp >= $${paramCount}`;
        values.push(startDate);
      }

      if (endDate) {
        paramCount++;
        query += ` AND timestamp <= $${paramCount}`;
        values.push(endDate);
      }

      query += ' ORDER BY timestamp DESC';

      const result = await this.db.query(query, values);
      return result.rows.map((row: any) => this.mapRowToEntity(row));
    } catch (error) {
      throw new Error(`Failed to find analytics events: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getEventCounts(startDate?: Date, endDate?: Date): Promise<Record<string, number>> {
    try {
      let query = 'SELECT event, COUNT(*) as count FROM analytics_events';
      const values: any[] = [];
      let paramCount = 0;

      if (startDate || endDate) {
        query += ' WHERE';
        const conditions: string[] = [];

        if (startDate) {
          paramCount++;
          conditions.push(`timestamp >= $${paramCount}`);
          values.push(startDate);
        }

        if (endDate) {
          paramCount++;
          conditions.push(`timestamp <= $${paramCount}`);
          values.push(endDate);
        }

        query += ` ${conditions.join(' AND ')}`;
      }

      query += ' GROUP BY event ORDER BY count DESC';

      const result = await this.db.query(query, values);
      const counts: Record<string, number> = {};
      
      for (const row of result.rows) {
        counts[row.event] = parseInt(row.count);
      }

      return counts;
    } catch (error) {
      throw new Error(`Failed to get event counts: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export class SystemLogRepository extends Repository<SystemLog> {
  constructor(db: any) {
    super('system_logs', db);
  }

  async findByLevel(level: string, limit: number = 100): Promise<SystemLog[]> {
    return this.findMany({ level }, limit);
  }

  async findErrors(limit: number = 50): Promise<SystemLog[]> {
    try {
      const query = `
        SELECT * FROM system_logs 
        WHERE level IN ('error', 'fatal') 
        ORDER BY timestamp DESC 
        LIMIT $1
      `;
      const result = await this.db.query(query, [limit]);
      return result.rows.map((row: any) => this.mapRowToEntity(row));
    } catch (error) {
      throw new Error(`Failed to find errors: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findByService(service: string, limit: number = 100): Promise<SystemLog[]> {
    return this.findMany({ service }, limit);
  }
}

// Repository factory
export class RepositoryFactory {
  private db: any;

  constructor(database: any) {
    this.db = database;
  }

  getUserRepository(): UserRepository {
    return new UserRepository(this.db);
  }

  getContactRepository(): ContactRepository {
    return new ContactRepository(this.db);
  }

  getEligibilityRepository(): EligibilityRepository {
    return new EligibilityRepository(this.db);
  }

  getScamRepository(): ScamRepository {
    return new ScamRepository(this.db);
  }

  getTestimonialRepository(): TestimonialRepository {
    return new TestimonialRepository(this.db);
  }

  getAnalyticsRepository(): AnalyticsRepository {
    return new AnalyticsRepository(this.db);
  }

  getSystemLogRepository(): SystemLogRepository {
    return new SystemLogRepository(this.db);
  }

  getDocumentChecklistRepository(): Repository<DocumentChecklist> {
    return new Repository<DocumentChecklist>('document_checklists', this.db);
  }

  getChatSessionRepository(): Repository<ChatSession> {
    return new Repository<ChatSession>('chat_sessions', this.db);
  }

  getServiceInquiryRepository(): Repository<ServiceInquiry> {
    return new Repository<ServiceInquiry>('service_inquiries', this.db);
  }
}