import { NextResponse } from 'next/server'
import { BaseApiHandler, ValidationRule, createApiHandler } from '@/lib/api/base'
import { logger } from '@/lib/services/logger'

class ConsultationBookApiHandler extends BaseApiHandler {
  async handle(): Promise<NextResponse> {
    if (this.request.method === 'POST') {
      return this.handlePost()
    } else if (this.request.method === 'GET') {
      return NextResponse.json({ success: true, message: 'Consultation booking API' })
    } else {
      return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
    }
  }

  private async handlePost(): Promise<NextResponse> {
    const body = await this.getRequestBody()

    const rules: ValidationRule[] = [
      { field: 'firstName', required: true, type: 'string', minLength: 1 },
      { field: 'lastName', required: true, type: 'string', minLength: 1 },
      { field: 'email', required: true, type: 'email' },
      { field: 'phone', required: true, type: 'string', minLength: 5 },
      { field: 'country', required: true, type: 'string' },
      { field: 'preferredDestination', required: true, type: 'string' },
      { field: 'immigrationGoal', required: true, type: 'string' },
      { field: 'currentStatus', required: true, type: 'string' }
    ]

    this.validateRequest(rules, body)

    const booking = {
      consultationId: body.consultationId || `CONSULT-${Date.now()}`,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      source: body.source || 'consultation-page',
      data: body
    }

    logger.info('Consultation booking received', 'consultation-api', {
      service: 'consultation-api',
      sessionId: this.requestId,
      metadata: { email: body.email, country: body.country, destination: body.preferredDestination }
    })

    try {
      const { emailService } = await import('@/lib/services/email')
      await emailService.sendContactNotification(booking)
    } catch {}

    return this.createSuccessResponse(
      { consultationId: booking.consultationId, status: booking.status },
      'Consultation booked successfully',
      201
    )
  }
}

export const POST = createApiHandler(ConsultationBookApiHandler)
export const GET = createApiHandler(ConsultationBookApiHandler)
