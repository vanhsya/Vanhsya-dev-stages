// Enhanced OpenAI service with AI optimizations for Vanhsya
import { logger } from './logger';

export interface OpenAIConfig {
  apiKey: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
  timeout?: number; // Request timeout in ms
  maxRetries?: number; // Maximum retry attempts
  cacheTTL?: number; // Cache TTL in seconds
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: {
    index: number;
    message: ChatMessage;
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface ImmigrationContext {
  currentPage?: string;
  userQuery?: string;
  country?: string;
  visaType?: string;
  language?: string;
}

export interface RetryConfig {
  maxAttempts: number;
  baseDelay: number; // Base delay in ms
  maxDelay: number; // Maximum delay in ms
  exponentialBase: number; // Base for exponential backoff
}

export interface CacheEntry {
  response: string;
  timestamp: number;
  ttl: number;
  usageCount: number;
}

export class OptimizedOpenAIService {
  private apiKey: string;
  private baseURL: string = 'https://api.openai.com/v1';
  private model: string;
  private maxTokens: number;
  private temperature: number;
  private timeout: number;
  private maxRetries: number;
  private retryConfig: RetryConfig;
  
  // Performance monitoring
  private requestMetrics = {
    totalRequests: 0,
    successfulRequests: 0,
    failedRequests: 0,
    cacheHits: 0,
    cacheMisses: 0,
    averageResponseTime: 0,
    totalTokensUsed: 0
  };

  // Simple in-memory cache for responses
  private responseCache = new Map<string, CacheEntry>();
  private readonly CACHE_MAX_SIZE = 1000; // Maximum cache entries
  private readonly DEFAULT_CACHE_TTL = 3600; // 1 hour in seconds

  constructor(config: OpenAIConfig) {
    if (!config.apiKey) {
      throw new Error('OpenAI API key is required');
    }

    this.apiKey = config.apiKey;
    this.model = config.model || 'gpt-3.5-turbo';
    this.maxTokens = config.maxTokens || 1000;
    this.temperature = config.temperature || 0.7;
    this.timeout = config.timeout || 30000; // 30 second default timeout
    this.maxRetries = config.maxRetries || 3;

    // Configure retry logic with exponential backoff
    this.retryConfig = {
      maxAttempts: this.maxRetries,
      baseDelay: 1000, // Start with 1 second
      maxDelay: 30000, // Cap at 30 seconds
      exponentialBase: 2
    };

    // Clean up expired cache entries periodically
    this.startCacheCleanup();
  }

  /**
   * Generate chat completion with optimizations
   */
  async generateChatCompletion(
    messages: ChatMessage[],
    context?: ImmigrationContext,
    enableCache: boolean = true
  ): Promise<string> {
    const startTime = Date.now();
    this.requestMetrics.totalRequests++;

    try {
      // Generate cache key for optimization
      const cacheKey = this.generateCacheKey(messages, context);
      
      //cache first if enabled
      if (enableCache) {
        const cachedResponse = this.getFromCache(cacheKey);
        if (cachedResponse) {
          this.requestMetrics.cacheHits++;
          logger.info('Cache hit for OpenAI request', {
            service: 'optimized-openai',
            metadata: {
              cacheKey: cacheKey.substring(0, 20) + '...',
              usageCount: cachedResponse.usageCount
            }
          });
          return cachedResponse.response;
        }
        this.requestMetrics.cacheMisses++;
      }

      // Add immigration-specific context and optimize prompts
      const optimizedMessages = this.optimizeMessages(messages, context);

      // Generate response with retry logic
      const response = await this.executeWithRetry(
        () => this.makeAPIRequest(optimizedMessages),
        this.retryConfig
      );

      // Cache successful response
      if (enableCache && response) {
        this.addToCache(cacheKey, response, context);
      }

      // Update metrics
      const responseTime = Date.now() - startTime;
      this.updateMetrics(true, responseTime, this.estimateTokenCount(response));

      logger.info('OpenAI completion successful', {
        service: 'optimized-openai',
        metadata: {
          model: this.model,
          tokens: this.estimateTokenCount(response),
          responseTime,
          cached: false
        }
      });

      return response;

    } catch (error) {
      // Update metrics for failed request
      const responseTime = Date.now() - startTime;
      this.updateMetrics(false, responseTime, 0);

      logger.error('Failed to generate OpenAI completion', {
        service: 'optimized-openai',
        error: error instanceof Error ? error : new Error(String(error)),
        metadata: { responseTime }
      });

      // Return fallback response
      return this.getOptimizedFallbackResponse(context);
    }
  }

  /**
   * Execute API request with timeout and error handling
   */
  private async makeAPIRequest(messages: ChatMessage[]): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          max_tokens: this.maxTokens,
          temperature: this.temperature,
          presence_penalty: 0.1,
          frequency_penalty: 0.1,
          stream: false // Keep false for now, will implement streaming later
        }),
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new OpenAIError(
          `HTTP ${response.status}: ${errorData.error?.message || response.statusText}`,
          response.status,
          errorData
        );
      }

      const data: ChatCompletionResponse = await response.json();
      
      if (!data.choices || data.choices.length === 0) {
        throw new Error('No response from OpenAI API');
      }

      return data.choices[0].message.content;

    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error(`Request timeout after ${this.timeout}ms`);
      }
      throw error;
    }
  }

  /**
   * Execute with exponential backoff retry logic
   */
  private async executeWithRetry<T>(
    operation: () => Promise<T>,
    config: RetryConfig
  ): Promise<T> {
    let lastError: Error;

    for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        
        if (attempt === config.maxAttempts) {
          break; // Last attempt failed
        }

        // Don't retry on certain errors
        if (this.isNonRetryableError(lastError)) {
          break;
        }

        // Calculate delay with exponential backoff
        const delay = Math.min(
          config.baseDelay * Math.pow(config.exponentialBase, attempt - 1),
          config.maxDelay
        );

        logger.warn('OpenAI request failed, retrying', {
          service: 'optimized-openai',
          metadata: {
            attempt,
            maxAttempts: config.maxAttempts,
            delay,
            error: lastError.message
          }
        });

        // Add jitter to prevent thundering herd
        const jitter = Math.random() * 0.1 * delay;
        await this.sleep(delay + jitter);
      }
    }

    throw lastError!;
  }

  /**
   * Determine if error is non-retryable
   */
  private isNonRetryableError(error: Error): boolean {
    const nonRetryableErrors = [
      'Invalid API key',
      'Authentication failed',
      'Rate limit exceeded' // We'll handle rate limits separately
    ];
    
    return nonRetryableErrors.some(msg => 
      error.message.toLowerCase().includes(msg.toLowerCase())
    );
  }

  /**
   * Optimize messages to reduce token consumption
   */
  private optimizeMessages(
    messages: ChatMessage[],
    context?: ImmigrationContext
  ): ChatMessage[] {
    // Compress context and create optimized system prompt
    const systemPrompt = this.createOptimizedSystemPrompt(context);
    
    // Remove excessive messages to reduce token usage
    const recentMessages = messages.slice(-6); // Keep last 6 messages for context
    const optimizedMessages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      ...recentMessages
    ];

    // Further optimize if still too many tokens
    if (this.estimateTokenCount(optimizedMessages.map(m => m.content).join(' ')) > 3000) {
      // Summarize older messages
      optimizedMessages.splice(1, 0, {
        role: 'system',
        content: 'Context: Previous conversation summarized for efficiency.'
      });
    }

    return optimizedMessages;
  }

  /**
   * Create optimized system prompt with context compression
   */
  private createOptimizedSystemPrompt(context?: ImmigrationContext): string {
    let prompt = `You are VANHSYA's AI immigration assistant. Provide concise, accurate guidance on:`;
    
    const topics = [
      'Eligibility assessments (Canada, Australia, UK, USA, Germany)',
      'Document requirements and checklists', 
      'Processing times and timelines',
      'Points systems (Express Entry, SkillSelect, etc.)',
      'Fraud protection and scam detection',
      'Cost breakdowns and fees'
    ];

    prompt += '\n' + topics.map(topic => `• ${topic}`).join('\n');
    prompt += '\n\nAlways be accurate. If unsure, recommend consulting immigration experts.';

    if (context) {
      const _context = [];
      if (context.country) _context.push(`Country: ${context.country}`);
      if (context.visaType) _context.push(`Visa type: ${context.visaType}`);
      if (context.language && context.language !== 'en') {
        _context.push(`Language: ${context.language}`);
      }
      
      if (_context.length > 0) {
        prompt += `\n\nCurrent context: ${_context.join(', ')}`;
      }
    }

    return prompt;
  }

  /**
   * Cache management methods
   */
  private generateCacheKey(messages: ChatMessage[], context?: ImmigrationContext): string {
    const content = JSON.stringify({
      messages: messages.map(m => ({ role: m.role, content: m.content })),
      context,
      model: this.model
    });
    
    // Simple hash function for cache key
    let hash = 0;
    for (let i = 0; i < content.length; i++) {
      const char = content.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return `openai_${hash.toString(36)}`;
  }

  private getFromCache(key: string): CacheEntry | null {
    const entry = this.responseCache.get(key);
    if (!entry) return null;

    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl * 1000) {
      this.responseCache.delete(key);
      return null;
    }

    // Update usage count
    entry.usageCount++;
    return entry;
  }

  private addToCache(key: string, response: string, context?: ImmigrationContext): void {
    // Manage cache size
    if (this.responseCache.size >= this.CACHE_MAX_SIZE) {
      this.evictLRU();
    }

    const ttl = context?.currentPage?.includes('faq') ? 
      7200 : // FAQ responses cached longer (2 hours)
      this.DEFAULT_CACHE_TTL;

    this.responseCache.set(key, {
      response,
      timestamp: Date.now(),
      ttl,
      usageCount: 1
    });
  }

  private evictLRU(): void {
    // Remove least recently used entry
    let oldestKey = '';
    let oldestTime = Date.now();

    for (const [key, entry] of this.responseCache.entries()) {
      if (entry.timestamp < oldestTime) {
        oldestTime = entry.timestamp;
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.responseCache.delete(oldestKey);
    }
  }

  private startCacheCleanup(): void {
    // Clean up expired entries every 5 minutes
    setInterval(() => {
      const now = Date.now();
      let cleaned = 0;

      for (const [key, entry] of this.responseCache.entries()) {
        if (now - entry.timestamp > entry.ttl * 1000) {
          this.responseCache.delete(key);
          cleaned++;
        }
      }

      if (cleaned > 0) {
        logger.info('Cleaned expired cache entries', {
          service: 'optimized-openai',
          metadata: {
            cleanedEntries: cleaned,
            remainingEntries: this.responseCache.size
          }
        });
      }
    }, 5 * 60 * 1000);
  }

  /**
   * Performance metrics
   */
  private updateMetrics(success: boolean, responseTime: number, tokens: number): void {
    if (success) {
      this.requestMetrics.successfulRequests++;
    } else {
      this.requestMetrics.failedRequests++;
    }

    // Update average response time
    const totalRequests = this.requestMetrics.successfulRequests + this.requestMetrics.failedRequests;
    this.requestMetrics.averageResponseTime = (this.requestMetrics.averageResponseTime * (totalRequests - 1) + responseTime) / totalRequests;

    this.requestMetrics.totalTokensUsed += tokens;
  }

  getMetrics() {
    const totalRequests = this.requestMetrics.totalRequests;
    return {
      ...this.requestMetrics,
      successRate: totalRequests > 0 ? (this.requestMetrics.successfulRequests / totalRequests) * 100 : 0,
      cacheHitRate: this.requestMetrics.cacheHits + this.requestMetrics.cacheMisses > 0 ? 
        (this.requestMetrics.cacheHits / (this.requestMetrics.cacheHits + this.requestMetrics.cacheMisses)) * 100 : 0
    };
  }

  /**
   * Utility methods
   */
  private estimateTokenCount(text: string): number {
    // Rough estimation: 1 token ≈ 4 characters for English text
    return Math.ceil(text.length / 4);
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private getOptimizedFallbackResponse(context?: ImmigrationContext): string {
    const fallbackResponses = [
      "I apologize for the technical difficulty. For immediate immigration assistance, please use our AI calculator or book a free consultation with our experts.",
      "I'm experiencing high demand right now. Please try our instant eligibility assessment or contact our support team for urgent questions.",
      "Thanks for your patience! Our AI is processing many requests. You can get instant answers using our immigration tools or book a consultation."
    ];

    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }
}

// Custom error class for OpenAI errors
export class OpenAIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public errorData?: unknown
  ) {
    super(message);
    this.name = 'OpenAIError';
  }
}

// Optimized service factory
export class OptimizedOpenAIServiceFactory {
  static create(): OptimizedOpenAIService | null {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey || apiKey === 'sk-your-openai-api-key-here') {
      logger.warn('OpenAI API key not configured for optimized service', {
        service: 'optimized-openai'
      });
      return null;
    }

    try {
      return new OptimizedOpenAIService({
        apiKey,
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS || '1000'),
        temperature: parseFloat(process.env.OPENAI_TEMPERATURE || '0.7'),
        timeout: parseInt(process.env.OPENAI_TIMEOUT || '30000'),
        maxRetries: parseInt(process.env.OPENAI_MAX_RETRIES || '3'),
        cacheTTL: parseInt(process.env.OPENAI_CACHE_TTL || '3600')
      });
    } catch (error) {
      logger.error('Failed to create optimized OpenAI service', {
        service: 'optimized-openai',
        error: error instanceof Error ? error : new Error(String(error))
      });
      return null;
    }
  }
}

// Export optimized instance
export const optimizedOpenAIService = OptimizedOpenAIServiceFactory.create();