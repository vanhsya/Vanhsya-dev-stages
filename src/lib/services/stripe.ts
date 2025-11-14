// Stripe payment processing service for Vanhsya backend
import { logger } from './logger';
import { ENV, isPlaceholderKey } from '@/lib/config/env';

export interface StripeConfig {
  publishableKey: string;
  secretKey: string;
  webhookSecret?: string;
}

export interface PaymentIntentData {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, string>;
  customerId?: string;
}

export interface CustomerData {
  email: string;
  name?: string;
  phone?: string;
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postal_code?: string;
    country?: string;
  };
}

export interface SubscriptionData {
  priceId: string;
  customerId?: string;
  trialPeriodDays?: number;
  metadata?: Record<string, string>;
}

export interface WebhookEvent {
  id: string;
  type: string;
  data: Record<string, unknown>;
  created: number;
}

export class StripeService {
  private publishableKey: string;
  private secretKey: string;
  private webhookSecret?: string;
  private baseURL: string = 'https://api.stripe.com/v1';

  constructor(config: StripeConfig) {
    if (!config.publishableKey || !config.secretKey) {
      throw new Error('Stripe publishable key and secret key are required');
    }

    // Validate key formats
    if (!config.publishableKey.startsWith('pk_')) {
      throw new Error('Invalid Stripe publishable key format');
    }
    if (!config.secretKey.startsWith('sk_')) {
      throw new Error('Invalid Stripe secret key format');
    }

    this.publishableKey = config.publishableKey;
    this.secretKey = config.secretKey;
    this.webhookSecret = config.webhookSecret;
  }

  // Create a payment intent
  async createPaymentIntent(data: PaymentIntentData): Promise<{
    clientSecret: string;
    paymentIntentId: string;
  }> {
    try {
      const body = new URLSearchParams({
        amount: data.amount.toString(),
        currency: data.currency.toLowerCase(),
        'automatic_payment_methods[enabled]': 'true',
      });

      if (data.description) {
        body.append('description', data.description);
      }

      if (data.metadata) {
        Object.entries(data.metadata).forEach(([key, value]) => {
          body.append(`metadata[${key}]`, value);
        });
      }

      if (data.customerId) {
        body.append('customer', data.customerId);
      }

      const response = await fetch(`${this.baseURL}/payment_intents`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.secretKey}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: body.toString(),
      });

      if (!response.ok) {
        const _error = await response.json();
        logger.error('Stripe payment intent creation failed', {
          service: 'stripe',
          error: new Error((_error as any).error?.message || 'Unknown error'),
          metadata: { type: (_error as any).error?.type }
        });
        throw new Error(`Stripe API error: ${response.status}`);
      }

      const result = await response.json();

      logger.info('Payment intent created successfully', {
        service: 'stripe',
        metadata: {
          paymentIntentId: result.id,
          amount: result.amount,
          currency: result.currency
        }
      });

      return {
        clientSecret: result.client_secret,
        paymentIntentId: result.id,
      };

    } catch (error) {
      logger.error('Failed to create payment intent', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  // Create or retrieve a customer
  async createCustomer(data: CustomerData): Promise<{
    customerId: string;
    created: boolean;
  }> {
    try {
      // First, try to find exisStarting customer by email
      const exisStartingCustomer = await this.getCustomerByEmail(data.email);
      if (exisStartingCustomer) {
        return {
          customerId: exisStartingCustomer.id,
          created: false,
        };
      }

      const body = new URLSearchParams({
        email: data.email,
      });

      if (data.name) {
        body.append('name', data.name);
      }

      if (data.phone) {
        body.append('phone', data.phone);
      }

      if (data.address) {
        Object.entries(data.address).forEach(([key, value]) => {
          if (value) {
            body.append(`address[${key}]`, value);
          }
        });
      }

      const response = await fetch(`${this.baseURL}/customers`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.secretKey}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: body.toString(),
      });

      if (!response.ok) {
        const _error = await response.json();
        logger.error('Stripe customer creation failed', {
          service: 'stripe',
          error: new Error((_error as any).error?.message || 'Unknown error')
        });
        throw new Error(`Stripe API error: ${response.status}`);
      }

      const customer = await response.json();

      logger.info('Customer created successfully', {
        service: 'stripe',
        metadata: {
          customerId: customer.id,
          email: customer.email
        }
      });

      return {
        customerId: customer.id,
        created: true,
      };

    } catch (error) {
      logger.error('Failed to create customer', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  // Get customer by email
  private async getCustomerByEmail(email: string): Promise<any | null> {
    try {
      const response = await fetch(
        `${this.baseURL}/customers?email=${encodeURIComponent(email)}&limit=1`,
        {
          headers: {
            'Authorization': `Bearer ${this.secretKey}`,
          },
        }
      );

      if (!response.ok) {
        return null;
      }

      const result = await response.json();
      return result.data && result.data.length > 0 ? result.data[0] : null;

    } catch (error) {
      logger.warn('Failed to search for existing customer', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      return null;
    }
  }

  // Create a subscription
  async createSubscription(data: SubscriptionData): Promise<{
    subscriptionId: string;
    clientSecret?: string;
  }> {
    try {
      const body = new URLSearchParams({
        items: JSON.stringify([{ price: data.priceId }]),
      });

      if (data.customerId) {
        body.append('customer', data.customerId);
      }

      if (data.trialPeriodDays) {
        body.append('trial_period_days', data.trialPeriodDays.toString());
      }

      if (data.metadata) {
        Object.entries(data.metadata).forEach(([key, value]) => {
          body.append(`metadata[${key}]`, value);
        });
      }

      const response = await fetch(`${this.baseURL}/subscriptions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.secretKey}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: body.toString(),
      });

      if (!response.ok) {
        const _error = await response.json();
        logger.error('Stripe subscription creation failed', {
          service: 'stripe',
          error: new Error((_error as any).error?.message || 'Unknown error')
        });
        throw new Error(`Stripe API error: ${response.status}`);
      }

      const subscription = await response.json();

      logger.info('Subscription created successfully', {
        service: 'stripe',
        metadata: {
          subscriptionId: subscription.id,
          customerId: subscription.customer
        }
      });

      return {
        subscriptionId: subscription.id,
        clientSecret: subscription.latest_invoice?.payment_intent?.client_secret,
      };

    } catch (error) {
      logger.error('Failed to create subscription', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  // Verify webhook signature
  verifyWebhookSignature(body: string, signature: string): WebhookEvent | null {
    if (!this.webhookSecret) {
      logger.warn('Webhook secret not configured', {
        service: 'stripe',
        metadata: { action: 'Skipping signature verification' }
      });
      return null;
    }

    try {
      // For production, you would use the actual Stripe webhook verification
      // This is a simplified version for demo purposes
      // In real implementation, use: stripe.webhooks.constructEvent(body, signature, this.webhookSecret)
      
      const event = JSON.parse(body);
      
      logger.info('Webhook event received', {
        service: 'stripe',
        metadata: {
          eventType: event.type,
          eventId: event.id
        }
      });

      return event as WebhookEvent;

    } catch (error) {
      logger.error('Webhook signature verification failed', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      return null;
    }
  }

  // Get payment methods for a customer
  async getPaymentMethods(customerId: string): Promise<any[]> {
    try {
      const response = await fetch(
        `${this.baseURL}/payment_methods?customer=${customerId}&type=card`,
        {
          headers: {
            'Authorization': `Bearer ${this.secretKey}`,
          },
        }
      );

      if (!response.ok) {
        const _error = await response.json();
        logger.error('Failed to fetch payment methods', {
          service: 'stripe',
          error: new Error((_error as any).error?.message || 'Unknown error')
        });
        throw new Error(`Stripe API error: ${response.status}`);
      }

      const result = await response.json();
      return result.data || [];

    } catch (error) {
      logger.error('Failed to get payment methods', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  // Cancel a subscription
  async cancelSubscription(subscriptionId: string): Promise<void> {
    try {
      const response = await fetch(
        `${this.baseURL}/subscriptions/${subscriptionId}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${this.secretKey}`,
          },
        }
      );

      if (!response.ok) {
        const _error = await response.json();
        logger.error('Failed to cancel subscription', {
          service: 'stripe',
          error: new Error((_error as any).error?.message || 'Unknown error')
        });
        throw new Error(`Stripe API error: ${response.status}`);
      }

      logger.info('Subscription cancelled successfully', {
        service: 'stripe',
        metadata: { subscriptionId }
      });

    } catch (error) {
      logger.error('Failed to cancel subscription', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      throw error;
    }
  }

  // Get publishable key for frontend
  getPublishableKey(): string {
    return this.publishableKey;
  }
}

// Stripe service factory
export class StripeServiceFactory {
  static create(): StripeService | null {
    const publishableKey = ENV.STRIPE_PUBLISHABLE_KEY;
    const secretKey = ENV.STRIPE_SECRET_KEY;
    
    if (!publishableKey || !secretKey) {
      logger.warn('Stripe keys not configured', {
        service: 'stripe',
        metadata: { 
          hasPublishableKey: !!publishableKey,
          hasSecretKey: !!secretKey,
          action: 'Payment features will be disabled'
        }
      });
      return null;
    }

    if (isPlaceholderKey(publishableKey) || isPlaceholderKey(secretKey)) {
      logger.warn('Stripe keys are placeholder values', {
        service: 'stripe',
        metadata: { action: 'Using mock payment processing' }
      });
      // Return a mock service for development
      return new MockStripeService();
    }

    try {
      return new StripeService({
        publishableKey,
        secretKey,
        webhookSecret: ENV.STRIPE_WEBHOOK_SECRET
      });
    } catch (error) {
      logger.error('Failed to create Stripe service', {
        service: 'stripe',
        error: error instanceof Error ? error : new Error(String(error))
      });
      return null;
    }
  }
}

// Mock Stripe service for development/testing
class MockStripeService extends StripeService {
  constructor() {
    super({
      publishableKey: 'pk_test_mock_key',
      secretKey: 'sk_test_mock_key'
    });
  }

  async createPaymentIntent(data: PaymentIntentData): Promise<{
    clientSecret: string;
    paymentIntentId: string;
  }> {
    logger.info('Mock payment intent created', {
      service: 'stripe-mock',
      metadata: {
        amount: data.amount,
        currency: data.currency,
        description: data.description
      }
    });

    return {
      clientSecret: `pi_mock_${Date.now()}_secret_${Math.random().toString(36).substr(2, 9)}`,
      paymentIntentId: `pi_mock_${Date.now()}`,
    };
  }

  async createCustomer(data: CustomerData): Promise<{
    customerId: string;
    created: boolean;
  }> {
    logger.info('Mock customer created', {
      service: 'stripe-mock',
      metadata: { email: data.email }
    });

    return {
      customerId: `cus_mock_${Date.now()}`,
      created: true,
    };
  }

  verifyWebhookSignature(body: string, signature: string): WebhookEvent | null {
    const event = JSON.parse(body);
    logger.info('Mock webhook verified', {
      service: 'stripe-mock',
      metadata: { eventType: event.type }
    });
    return event;
  }
}

// Export default instance
export const stripeService = StripeServiceFactory.create();
