import { NextResponse } from 'next/server';
import { BaseApiHandler, ValidationRule, createApiHandler } from '@/lib/api/base';
import { logger } from '@/lib/services/logger';

class ContactApiHandler extends BaseApiHandler {
  async handle(): Promise<NextResponse> {
    if (this.request.method === 'POST') {
      return this.handlePost();
    } else if (this.request.method === 'GET') {
      return this.handleGet();
    } else {
      return NextResponse.json(
        { success: false, error: 'Method not allowed' },
        { status: 405 }
      );
    }
  }

  private async handlePost(): Promise<NextResponse> {
    const body = await this.getRequestBody();

    // Validation rules
    const rules: ValidationRule[] = [
      { field: 'name', required: true, type: 'string', minLength: 2, maxLength: 100 },
      { field: 'email', required: true, type: 'email' },
      { field: 'phone', required: false, type: 'string', maxLength: 20 },
      { field: 'subject', required: true, type: 'string', minLength: 5, maxLength: 200 },
      { field: 'message', required: true, type: 'string', minLength: 10, maxLength: 2000 },
      { field: 'source', required: false, type: 'string', maxLength: 100 }
    ];

    this.validateRequest(rules, body);

    // Process contact form submission
    const contactData = {
      name: body.name,
      email: body.email,
      phone: body.phone || null,
      subject: body.subject,
      message: body.message,
      source: body.source || 'website',
      status: 'new',
      priority: 'medium',
      createdAt: new Date(),
      updatedAt: new Date(),
      metadata: {
        userAgent: this.request.headers.get('user-agent'),
        referer: this.request.headers.get('referer'),
        ip: this.request.headers.get('x-forwarded-for') || this.request.headers.get('x-real-ip')
      }
    };

    logger.info('Contact form submission received', 'contact-api', {
      service: 'contact-api',
      sessionId: this.requestId,
      metadata: {
        email: body.email,
        subject: body.subject,
        source: body.source
      }
    });

    // Store in database (simplified implementation)
    try {
      // For now, store contact data in console logs
      // In production, this would save to database
      logger.info('Contact form data ready for storage', 'contact', {
        service: 'contact',
        metadata: { name: contactData.name, email: contactData.email, subject: contactData.subject }
      });
    } catch (error) {
      logger.error('Failed to process contact data', 'contact', {
        service: 'contact',
        error: error instanceof Error ? error : new Error(String(error))
      });
    }

    // Send email notification to admin
    try {
      const { emailService } = await import('@/lib/services/email');
      await emailService.sendContactNotification(contactData);
    } catch (error) {
      logger.warn('Failed to send contact notification email', 'contact', {
        service: 'contact',
        error: error instanceof Error ? error : new Error(String(error))
      });
    }

    // Send confirmation email to user
    try {
      const { emailService } = await import('@/lib/services/email');
      await emailService.sendContactConfirmation(
        contactData.email,
        contactData.name,
        contactData.subject,
        contactData.message
      );
    } catch (error) {
      logger.warn('Failed to send confirmation email', 'contact', {
        service: 'contact',
        error: error instanceof Error ? error : new Error(String(error))
      });
    }

    return this.createSuccessResponse(
      { id: 'temp-id', ...contactData },
      'Contact form submitted successfully. We will get back to you soon!',
      201
    );
  }

  private async handleGet(): Promise<NextResponse> {
    return this.createSuccessResponse({
      message: 'Contact API endpoint available',
      endpoints: {
        'POST /api/contact': 'Submit contact form',
        'GET /api/contact': 'Get API information'
      },
      requiredFields: ['name', 'email', 'subject', 'message'],
      optionalFields: ['phone', 'source']
    });
  }
}

export const POST = createApiHandler(ContactApiHandler);
export const GET = createApiHandler(ContactApiHandler);
