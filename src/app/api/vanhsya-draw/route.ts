import { NextRequest, NextResponse } from 'next/server';
import { vanhsyaDrawService } from '@/lib/services/drawService';
import { logger } from '@/lib/services/logger';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const action = searchParams.get('action');

    switch (action) {
      case 'next-draw':
        return NextResponse.json({
          success: true,
          nextDrawDate: vanhsyaDrawService.getNextDrawDate(),
          timeUntilDraw: vanhsyaDrawService.getTimeUntilNextDraw()
        });

      case 'stats':
        return NextResponse.json({
          success: true,
          stats: vanhsyaDrawService.getParticipationStats()
        });

      case 'history':
        return NextResponse.json({
          success: true,
          history: await vanhsyaDrawService.getDraw()
        });

      default:
        return NextResponse.json({
          success: true,
          message: 'VANHSYA Lucky Draw API',
          endpoints: {
            'GET ?action=next-draw': 'Get next draw information',
            'GET ?action=stats': 'Get participation statistics',
            'GET ?action=history': 'Get draw history',
            'POST': 'Submit draw entry with payment'
          }
        });
    }
  } catch (error) {
    logger.error('VANHSYA Draw API GET error', 'vanhsya-draw', {
      error: error instanceof Error ? error : new Error(String(error))
    });

    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, ...data } = body;

    switch (action) {
      case 'enter-draw':
        const { userId, userName, email, numbers, tier, paymentMethod, paymentDetails } = data;

        // Validate input
        if (!userId || !userName || !email || !numbers || !tier) {
          return NextResponse.json(
            { success: false, error: 'Missing required fields' },
            { status: 400 }
          );
        }

        if (!Array.isArray(numbers) || numbers.length !== 6) {
          return NextResponse.json(
            { success: false, error: 'Must select exactly 6 numbers' },
            { status: 400 }
          );
        }

        if (!['basic', 'premium', 'platinum'].includes(tier)) {
          return NextResponse.json(
            { success: false, error: 'Invalid tier selection' },
            { status: 400 }
          );
        }

        // Validate numbers are within range
        const invalidNumbers = numbers.filter((num: number) => num < 1 || num > 49);
        if (invalidNumbers.length > 0) {
          return NextResponse.json(
            { success: false, error: 'Numbers must be between 1 and 49' },
            { status: 400 }
          );
        }

        //for duplicate numbers
        const uniqueNumbers = [...new Set(numbers)];
        if (uniqueNumbers.length !== 6) {
          return NextResponse.json(
            { success: false, error: 'All numbers must be unique' },
            { status: 400 }
          );
        }

        // Process payment and entry
        const entryFee = tier === 'basic' ? 10 : tier === 'premium' ? 20 : 50;

        const paymentResult = await vanhsyaDrawService.processPayment({
          userId,
          userName,
          email,
          numbers: numbers.sort((a: number, b: number) => a - b),
          tier,
          entryFee
        });

        if (paymentResult.success) {
          logger.info('VANHSYA Draw entry successful', 'vanhsya-draw', {
            userId,
            metadata: {
              tier,
              entryFee,
              transactionId: paymentResult.transactionId
            }
          });

          return NextResponse.json({
            success: true,
            message: 'Entry confirmed! Good luck!',
            transactionId: paymentResult.transactionId,
            entryDetails: {
              numbers: numbers.sort((a: number, b: number) => a - b),
              tier,
              entryFee,
              nextDrawDate: vanhsyaDrawService.getNextDrawDate()
            }
          });
        } else {
          return NextResponse.json(
            { success: false, error: 'Payment processing failed' },
            { status: 400 }
          );
        }

      case 'validate-payment':
        const { transactionId } = data;
        
        if (!transactionId) {
          return NextResponse.json(
            { success: false, error: 'Transaction ID required' },
            { status: 400 }
          );
        }

        // In production, this would validate with payment processor
        return NextResponse.json({
          success: true,
          valid: true,
          status: 'confirmed'
        });

      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }
  } catch (error) {
    logger.error('VANHSYA Draw API POST error', 'vanhsya-draw', {
      error: error instanceof Error ? error : new Error(String(error))
    });

    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    switch (action) {
      case 'trigger-draw':
        // Manual draw trigger (admin only in production)
        logger.info('Manual draw trigger requested', 'vanhsya-draw');
        
        return NextResponse.json({
          success: true,
          message: 'Draw will be triggered at the scheduled time'
        });

      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }
  } catch (error) {
    logger.error('VANHSYA Draw API PUT error', 'vanhsya-draw', {
      error: error instanceof Error ? error : new Error(String(error))
    });

    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
