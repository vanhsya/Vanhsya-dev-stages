// API Integration Testing Service for Vanhsya
import { logger } from '../services/logger';
import { openaiService } from '../services/openai';
import { stripeService } from '../services/stripe';
import { googleMapsService } from '../services/google-maps';
import { enhancedEmailService } from '../services/enhanced-email';
import { databaseService, getDatabaseService } from '../services/database';

export interface TestResult {
  service: string;
  test: string;
  status: 'pass' | 'fail' | 'warning';
  message: string;
  responseTime?: number;
  error?: string;
  details?: Record<string, unknown>;
}

export interface ApiTestSuite {
  name: string;
  tests: ApiTest[];
}

export interface ApiTest {
  name: string;
  description: string;
  testFunction: () => Promise<TestResult>;
}

export class ApiIntegrationTester {
  private results: TestResult[] = [];

  async runAllTests(): Promise<TestResult[]> {
    this.results = [];
    
    logger.info('Starting API integration tests', { service: 'api-tester' });

    const testSuites = await this.createTestSuites();

    for (const suite of testSuites) {
      logger.info(`Running test suite: ${suite.name}`, { service: 'api-tester' });
      
      for (const test of suite.tests) {
        try {
          const result = await test.testFunction();
          this.results.push(result);
          
          logger.info(`Test completed: ${test.name}`, {
            service: 'api-tester',
            metadata: {
              service: result.service,
              status: result.status,
              message: result.message
            }
          });
        } catch (error) {
          const result: TestResult = {
            service: 'unknown',
            test: test.name,
            status: 'fail',
            message: 'Test execution failed',
            error: error instanceof Error ? error.message : String(error)
          };
          this.results.push(result);
        }
      }
    }

    this.generateTestReport();
    return this.results;
  }

  private async createTestSuites(): Promise<ApiTestSuite[]> {
    return [
      await this.createOpenAITests(),
      await this.createStripeTests(),
      await this.createGoogleMapsTests(),
      await this.createEmailTests(),
      await this.createDatabaseTests(),
      await this.createEnvironmentTests()
    ];
  }

  private async createOpenAITests(): Promise<ApiTestSuite> {
    return {
      name: 'OpenAI API Integration',
      tests: [
        {
          name: 'OpenAI Service Initialization',
          description: 'Test if OpenAI service is properly configured and initialized',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            if (!openaiService) {
              return {
                service: 'openai',
                test: 'initialization',
                status: 'warning',
                message: 'OpenAI service not configured - using fallback responses',
                responseTime: Date.now() - startTime
              };
            }

            return {
              service: 'openai',
              test: 'initialization',
              status: 'pass',
              message: 'OpenAI service successfully initialized',
              responseTime: Date.now() - startTime,
              details: {
                hasApiKey: !!process.env.OPENAI_API_KEY,
                model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo'
              }
            };
          }
        },
        {
          name: 'OpenAI Chat Completion',
          description: 'Test OpenAI chat completion functionality',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            if (!openaiService) {
              return {
                service: 'openai',
                test: 'chat-completion',
                status: 'warning',
                message: 'OpenAI service not available - skipping test',
                responseTime: Date.now() - startTime
              };
            }

            try {
              const response = await openaiService.generateChatCompletion(
                [{ role: 'user', content: 'Hello, this is a test message.' }],
                { userQuery: 'test', language: 'en' }
              );

              const responseTime = Date.now() - startTime;

              if (!response || response.length < 10) {
                return {
                  service: 'openai',
                  test: 'chat-completion',
                  status: 'fail',
                  message: 'OpenAI returned empty or very short response',
                  responseTime,
                  details: { responseLength: response?.length || 0 }
                };
              }

              return {
                service: 'openai',
                test: 'chat-completion',
                status: 'pass',
                message: 'OpenAI chat completion successful',
                responseTime,
                details: {
                  responseLength: response.length,
                  responsePreview: response.substring(0, 100)
                }
              };

            } catch (error) {
              return {
                service: 'openai',
                test: 'chat-completion',
                status: 'fail',
                message: 'OpenAI chat completion failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        }
      ]
    };
  }

  private async createStripeTests(): Promise<ApiTestSuite> {
    return {
      name: 'Stripe Payment Integration',
      tests: [
        {
          name: 'Stripe Service Initialization',
          description: 'Test if Stripe service is properly configured',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            if (!stripeService) {
              return {
                service: 'stripe',
                test: 'initialization',
                status: 'warning',
                message: 'Stripe service not configured - payments will use mock mode',
                responseTime: Date.now() - startTime
              };
            }

            try {
              const publishableKey = stripeService.getPublishableKey();
              
              return {
                service: 'stripe',
                test: 'initialization',
                status: 'pass',
                message: 'Stripe service successfully initialized',
                responseTime: Date.now() - startTime,
                details: {
                  hasPublishableKey: !!publishableKey,
                  keyFormat: publishableKey?.substring(0, 10) + '...'
                }
              };

            } catch (error) {
              return {
                service: 'stripe',
                test: 'initialization',
                status: 'fail',
                message: 'Stripe service initialization failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        },
        {
          name: 'Stripe Payment Intent Creation',
          description: 'Test Stripe payment intent creation',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            if (!stripeService) {
              return {
                service: 'stripe',
                test: 'payment-intent',
                status: 'warning',
                message: 'Stripe service not available - skipping test',
                responseTime: Date.now() - startTime
              };
            }

            try {
              const result = await stripeService.createPaymentIntent({
                amount: 1000, // $10.00
                currency: 'usd',
                description: 'Test payment for API testing',
                metadata: { test: 'true' }
              });

              if (!result.clientSecret) {
                return {
                  service: 'stripe',
                  test: 'payment-intent',
                  status: 'fail',
                  message: 'Stripe payment intent creation failed - no client secret',
                  responseTime: Date.now() - startTime
                };
              }

              return {
                service: 'stripe',
                test: 'payment-intent',
                status: 'pass',
                message: 'Stripe payment intent creation successful',
                responseTime: Date.now() - startTime,
                details: {
                  hasClientSecret: !!result.clientSecret,
                  paymentIntentId: result.paymentIntentId
                }
              };

            } catch (error) {
              return {
                service: 'stripe',
                test: 'payment-intent',
                status: 'fail',
                message: 'Stripe payment intent creation failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        }
      ]
    };
  }

  private async createGoogleMapsTests(): Promise<ApiTestSuite> {
    return {
      name: 'Google Maps Integration',
      tests: [
        {
          name: 'Google Maps Service Initialization',
          description: 'Test if Google Maps service is properly configured',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            if (!googleMapsService) {
              return {
                service: 'google-maps',
                test: 'initialization',
                status: 'warning',
                message: 'Google Maps service not configured - location features limited',
                responseTime: Date.now() - startTime
              };
            }

            try {
              const countries = googleMapsService.getAllSupportedCountries();
              
              return {
                service: 'google-maps',
                test: 'initialization',
                status: 'pass',
                message: 'Google Maps service successfully initialized',
                responseTime: Date.now() - startTime,
                details: {
                  supportedCountries: countries.length,
                  hasApiKey: !!process.env.GOOGLE_MAPS_API_KEY
                }
              };

            } catch (error) {
              return {
                service: 'google-maps',
                test: 'initialization',
                status: 'fail',
                message: 'Google Maps service initialization failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        },
        {
          name: 'Google Maps Geocoding',
          description: 'Test Google Maps geocoding functionality',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            if (!googleMapsService) {
              return {
                service: 'google-maps',
                test: 'geocoding',
                status: 'warning',
                message: 'Google Maps service not available - skipping test',
                responseTime: Date.now() - startTime
              };
            }

            try {
              const result = await googleMapsService.geocodeAddress('New York, NY, USA');
              
              if (!result) {
                return {
                  service: 'google-maps',
                  test: 'geocoding',
                  status: 'fail',
                  message: 'Google Maps geocoding failed - no result',
                  responseTime: Date.now() - startTime
                };
              }

              return {
                service: 'google-maps',
                test: 'geocoding',
                status: 'pass',
                message: 'Google Maps geocoding successful',
                responseTime: Date.now() - startTime,
                details: {
                  formattedAddress: result.formatted_address,
                  latitude: result.latitude,
                  longitude: result.longitude
                }
              };

            } catch (error) {
              return {
                service: 'google-maps',
                test: 'geocoding',
                status: 'fail',
                message: 'Google Maps geocoding failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        }
      ]
    };
  }

  private async createEmailTests(): Promise<ApiTestSuite> {
    return {
      name: 'Email Service Integration',
      tests: [
        {
          name: 'Email Service Initialization',
          description: 'Test if email service is properly configured',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            try {
              const service = enhancedEmailService;
              
              return {
                service: 'email',
                test: 'initialization',
                status: 'pass',
                message: 'Enhanced email service successfully initialized',
                responseTime: Date.now() - startTime,
                details: {
                  hasGridKey: !!process.env.SENDGRID_API_KEY,
                  hasResendKey: !!process.env.RESEND_API_KEY,
                  environment: process.env.NODE_ENV
                }
              };

            } catch (error) {
              return {
                service: 'email',
                test: 'initialization',
                status: 'fail',
                message: 'Email service initialization failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        },
        {
          name: 'Email Template Rendering',
          description: 'Test email template rendering functionality',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            try {
              const service = enhancedEmailService;
              
              if (!service) {
                return {
                  service: 'email',
                  test: 'template-rendering',
                  status: 'warning',
                  message: 'Email service not available - skipping test',
                  responseTime: Date.now() - startTime
                };
              }
              
              const result = await service.sendEmail({
                to: 'test@example.com',
                template: 'contact-confirmation',
                templateData: {
                  name: 'Test',
                  subject: 'Test Subject',
                  email: 'test@example.com',
                  timestamp: new Date().toISOString()
                }
              });

              return {
                service: 'email',
                test: 'template-rendering',
                status: result.success ? 'pass' : 'fail',
                message: result.success ? 'Email template rendering successful' : 'Email template rendering failed',
                responseTime: Date.now() - startTime,
                details: {
                  messageId: result.messageId,
                  provider: result.provider
                }
              };

            } catch (error) {
              return {
                service: 'email',
                test: 'template-rendering',
                status: 'fail',
                message: 'Email template rendering failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        }
      ]
    };
  }

  private async createDatabaseTests(): Promise<ApiTestSuite> {
    return {
      name: 'Database Integration',
      tests: [
        {
          name: 'Database Service Initialization',
          description: 'Test if database service is properly configured',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            try {
              const db = await getDatabaseService();
              const health = await db.health();
              
              return {
                service: 'database',
                test: 'initialization',
                status: health.status === 'healthy' ? 'pass' : 'warning',
                message: `Database service status: ${health.status}`,
                responseTime: Date.now() - startTime,
                details: {
                  primary: health.primary,
                  fallback: health.fallback,
                  errors: health.errors
                }
              };

            } catch (error) {
              return {
                service: 'database',
                test: 'initialization',
                status: 'fail',
                message: 'Database service initialization failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        },
        {
          name: 'Database Query Execution',
          description: 'Test database query execution',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            try {
              const db = await getDatabaseService();
              
              // Test basic query
              const result = await db.query('SELECT 1 as test_value');
              
              if (!result || result.length === 0) {
                return {
                  service: 'database',
                  test: 'query-execution',
                  status: 'fail',
                  message: 'Database query failed - no result',
                  responseTime: Date.now() - startTime
                };
              }

              return {
                service: 'database',
                test: 'query-execution',
                status: 'pass',
                message: 'Database query execution successful',
                responseTime: Date.now() - startTime,
                details: {
                  result: result[0],
                  queryTime: Date.now() - startTime
                }
              };

            } catch (error) {
              return {
                service: 'database',
                test: 'query-execution',
                status: 'fail',
                message: 'Database query execution failed',
                responseTime: Date.now() - startTime,
                error: error instanceof Error ? error.message : String(error)
              };
            }
          }
        }
      ]
    };
  }

  private async createEnvironmentTests(): Promise<ApiTestSuite> {
    return {
      name: 'Environment Configuration',
      tests: [
        {
          name: 'Environment Variables Validation',
          description: 'Test if required environment variables are properly configured',
          testFunction: async (): Promise<TestResult> => {
            const startTime = Date.now();
            
            const requiredVars = [
              'NODE_ENV',
              'NEXT_PUBLIC_SITE_URL',
              'DATABASE_URL',
              'OPENAI_API_KEY',
              'STRIPE_PUBLISHABLE_KEY',
              'SENDGRID_API_KEY',
              'GOOGLE_MAPS_API_KEY'
            ];

            const missingVars: string[] = [];
            const presentVars: string[] = [];
            const placeholderVars: string[] = [];

            for (const varName of requiredVars) {
              const value = process.env[varName];
              
              if (!value) {
                missingVars.push(varName);
              } else if (value.includes('your-') || value.includes('placeholder') || value === 'pk_test_' || value === 'sk_') {
                placeholderVars.push(varName);
              } else {
                presentVars.push(varName);
              }
            }

            let status: 'pass' | 'warning' | 'fail' = 'pass';
            let message = 'All required environment variables are properly configured';

            if (missingVars.length > 0) {
              status = 'fail';
              message = `Missing environment variables: ${missingVars.join(', ')}`;
            } else if (placeholderVars.length > 0) {
              status = 'warning';
              message = `Some environment variables use placeholder values: ${placeholderVars.join(', ')}`;
            }

            return {
              service: 'environment',
              test: 'environment-variables',
              status,
              message,
              responseTime: Date.now() - startTime,
              details: {
                present: presentVars,
                missing: missingVars,
                placeholders: placeholderVars,
                total: requiredVars.length
              }
            };
          }
        }
      ]
    };
  }

  private generateTestReport(): void {
    const passCount = this.results.filter(r => r.status === 'pass').length;
    const failCount = this.results.filter(r => r.status === 'fail').length;
    const warningCount = this.results.filter(r => r.status === 'warning').length;
    const totalCount = this.results.length;

    logger.info('API Integration Test Report', {
      service: 'api-tester',
      metadata: {
        summary: {
          total: totalCount,
          passed: passCount,
          failed: failCount,
          warnings: warningCount,
          successRate: Math.round((passCount / totalCount) * 100)
        },
        detailedResults: this.results
      }
    });
  }

  getTestResults(): TestResult[] {
    return this.results;
  }

  getTestSummary(): {
    total: number;
    passed: number;
    failed: number;
    warnings: number;
    successRate: number;
  } {
    const total = this.results.length;
    const passed = this.results.filter(r => r.status === 'pass').length;
    const failed = this.results.filter(r => r.status === 'fail').length;
    const warnings = this.results.filter(r => r.status === 'warning').length;

    return {
      total,
      passed,
      failed,
      warnings,
      successRate: total > 0 ? Math.round((passed / total) * 100) : 0
    };
  }
}

// Export default instance
export const apiTester = new ApiIntegrationTester();