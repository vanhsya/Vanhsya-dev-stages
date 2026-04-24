// Stripe payment processing API routes
import { NextResponse } from 'next/server';
import { logger } from '@/lib/services/logger';
import { stripeService } from '@/lib/services/stripe';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, data } = body;

    switch (action) {
      case 'create-payment-intent':
        return await createPaymentIntent(data);
      
      case 'create-customer':
        return await createCustomer(data);
      
      case 'create-subscription':
        return await createSubscription(data);
      
      case 'get-publishable-key':
        return await getPublishableKey();
      
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }

  } catch (error) {
    logger.error('Payment API error', 'payments', {
      service: 'payments',
      error: error instanceof Error ? error : new Error(String(error))
    });
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function createPaymentIntent(data: {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, string>;
  customerId?: string;
}) {
  if (!stripeService) {
    return NextResponse.json(
      { success: false, error: 'Stripe service not available' },
      { status: 503 }
    );
  }

  try {
    const result = await stripeService.createPaymentIntent(data);
    
    logger.info('Payment intent created via API', 'payments', {
      service: 'payments',
      metadata: {
        paymentIntentId: result.paymentIntentId,
        amount: data.amount,
        currency: data.currency
      }
    });

    return NextResponse.json({
      success: true,
      ...result
    });

  } catch (error) {
    logger.error('Failed to create payment intent via API', 'payments', {
      service: 'payments',
      error: error instanceof Error ? error : new Error(String(error))
    });
    return NextResponse.json(
      { success: false, error: 'Failed to create payment intent' },
      { status: 500 }
    );
  }
}

async function createCustomer(data: {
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
}) {
  if (!stripeService) {
    return NextResponse.json(
      { success: false, error: 'Stripe service not available' },
      { status: 503 }
    );
  }

  try {
    const result = await stripeService.createCustomer(data);
    
    logger.info('Customer created via API', 'payments', {
      service: 'payments',
      metadata: {
        customerId: result.customerId,
        email: data.email,
        created: result.created
      }
    });

    return NextResponse.json({
      success: true,
      ...result
    });

  } catch (error) {
    logger.error('Failed to create customer via API', 'payments', {
      service: 'payments',
      error: error instanceof Error ? error : new Error(String(error))
    });
    return NextResponse.json(
      { success: false, error: 'Failed to create customer' },
      { status: 500 }
    );
  }
}

async function createSubscription(data: {
  priceId: string;
  customerId?: string;
  trialPeriodDays?: number;
  metadata?: Record<string, string>;
}) {
  if (!stripeService) {
    return NextResponse.json(
      { success: false, error: 'Stripe service not available' },
      { status: 503 }
    );
  }

  try {
    const result = await stripeService.createSubscription(data);
    
    logger.info('Subscription created via API', 'payments', {
      service: 'payments',
      metadata: {
        subscriptionId: result.subscriptionId,
        priceId: data.priceId,
        customerId: data.customerId
      }
    });

    return NextResponse.json({
      success: true,
      ...result
    });

  } catch (error) {
    logger.error('Failed to create subscription via API', 'payments', {
      service: 'payments',
      error: error instanceof Error ? error : new Error(String(error))
    });
    return NextResponse.json(
      { success: false, error: 'Failed to create subscription' },
      { status: 500 }
    );
  }
}

async function getPublishableKey() {
  if (!stripeService) {
    return NextResponse.json(
      { success: false, error: 'Stripe service not available' },
      { status: 503 }
    );
  }

  try {
    const publishableKey = stripeService.getPublishableKey();
    
    return NextResponse.json({
      success: true,
      publishableKey
    });

  } catch (error) {
    logger.error('Failed to get publishable key via API', 'payments', {
      service: 'payments',
      error: error instanceof Error ? error : new Error(String(error))
    });
    return NextResponse.json(
      { success: false, error: 'Failed to get publishable key' },
      { status: 500 }
    );
  }
}
