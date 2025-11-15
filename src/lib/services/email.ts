// Email service for Vanhsya backend
import { logger } from './logger';


export interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

export interface EmailOptions {
  to: string | string[];
  from?: string;
  subject?: string;
  html?: string;
  text?: string;
  template?: string;
  templateData?: Record<string, unknown>;
  attachments?: EmailAttachment[];
}

export interface EmailAttachment {
  filename: string;
  content: Buffer | string;
  contentType?: string;
}

export interface EmailProvider {
  sendEmail(options: EmailOptions): Promise<boolean>;
  validateEmail(email: string): boolean;
}

// Mock email provider for development
export class MockEmailProvider implements EmailProvider {
  async sendEmail(options: EmailOptions): Promise<boolean> {
    logger.info('Mock email sent', {
      service: 'email',
      metadata: {
        to: options.to,
        subject: options.subject,
        template: options.template
      }
    });

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return true;
  }

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

// SendGrid email provider (for production)
export class SendGridEmailProvider implements EmailProvider {
  private apiKey: string;
  private fromEmail: string;

  constructor(apiKey: string, fromEmail: string) {
    this.apiKey = apiKey;
    this.fromEmail = fromEmail;
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      // SendGrid integration implemented with fallback to console
      if (process.env.SENDGRID_API_KEY && typeof window === 'undefined') {
        const mod: any = await import('@sendgrid/mail');
        const sgMail = mod.default || mod;
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
        
        const msg = {
          to: options.to,
          from: options.from || this.fromEmail,
          subject: options.subject,
          text: options.text,
          html: options.html,
        };
        
        await sgMail.send(msg);
      } else {
        // Fallback structured log for development
        logger.info('Email (SendGrid not configured)', {
          service: 'email',
          metadata: {
            to: options.to,
            from: options.from || this.fromEmail,
            subject: options.subject,
            preview: (options.text || options.html || '').substring(0, 100) + '...'
          }
        });
      }
      logger.info('Email sent via SendGrid', {
        service: 'email',
        metadata: {
          to: options.to,
          subject: options.subject
        }
      });

      return true;
    } catch (error) {
      logger.error('Failed to send email via SendGrid', {
        service: 'email',
        error: error instanceof Error ? error : new Error(String(error)),
        metadata: {
          to: options.to,
          subject: options.subject
        }
      });
      return false;
    }
  }

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

// Email template manager
export class EmailTemplateManager {
  private templates: Map<string, EmailTemplate> = new Map();

  constructor() {
    this.loadDefaultTemplates();
  }

  private loadDefaultTemplates(): void {
    // Contact form confirmation template
    this.templates.set('contact-confirmation', {
      subject: 'Thank you for contacting Vanhsya Global',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">Vanhsya Global</h1>
            <p style="color: white; margin: 10px 0 0 0;">Your Immigration Partner</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333;">Hello {{name}},</h2>
            
            <p style="color: #666; line-height: 1.6;">
              Thank you for reaching out to Vanhsya Global! We have received your message and our expert immigration team will review it carefully.
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Your Message Details:</h3>
              <p><strong>Subject:</strong> {{subject}}</p>
              <p><strong>Email:</strong> {{email}}</p>
              <p><strong>Phone:</strong> {{phone}}</p>
            </div>
            
            <p style="color: #666; line-height: 1.6;">
              We typically respond within 24 hours during business days. For urgent matters, please call us directly.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://vanhsya.com" style="background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">Visit Our Website</a>
            </div>
          </div>
          
          <div style="background: #333; color: white; padding: 20px; text-align: center;">
            <p style="margin: 0;">© 2024 Vanhsya Global. All rights reserved.</p>
          </div>
        </div>
      `,
      text: `
        Hello {{name}},
        
        Thank you for reaching out to us! We have received your message and our team will get back to you within 24 hours.
        
        Your Message Details:
        Subject: {{subject}}
        Message: {{message}}
        
        In the meantime, feel free to explore our website for more information about our services.
        
        Visit us at: https://vanhsya.com
        
        © 2024 Vanhsya Global. All rights reserved.
      `
    });

    // Contact form notification template (for internal team)
    this.templates.set('contact-notification', {
      subject: 'New Contact Form Submission - {{subject}}',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #dc3545; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333;">Contact Details:</h2>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> {{name}}</p>
              <p><strong>Email:</strong> {{email}}</p>
              <p><strong>Phone:</strong> {{phone}}</p>
              <p><strong>Subject:</strong> {{subject}}</p>
              <p><strong>Source:</strong> {{source}}</p>
              <p><strong>Submitted:</strong> {{timestamp}}</p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Message:</h3>
              <p style="white-space: pre-wrap;">{{message}}</p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="mailto:{{email}}" style="background: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-right: 10px;">Reply to {{name}}</a>
              <a href="tel:{{phone}}" style="background: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">Call {{name}}</a>
            </div>
          </div>
        </div>
      `,
      text: `
        New Contact Form Submission
        
        Contact Details:
        Name: {{name}}
        Email: {{email}}
        Phone: {{phone}}
        Subject: {{subject}}
        Source: {{source}}
        Submitted: {{timestamp}}
        
        Message:
        {{message}}
        
        Reply to: {{email}}
        Call: {{phone}}
      `
    });
  }

  getTemplate(templateName: string): EmailTemplate | null {
    return this.templates.get(templateName) || null;
  }

  addTemplate(name: string, template: EmailTemplate): void {
    this.templates.set(name, template);
  }

  renderTemplate(templateName: string, data: Record<string, unknown>): EmailTemplate | null {
    const template = this.getTemplate(templateName);
    if (!template) return null;

    const rendered: EmailTemplate = {
      subject: this.interpolate(template.subject, data),
      html: this.interpolate(template.html, data),
      text: this.interpolate(template.text, data)
    };

    return rendered;
  }

  private interpolate(template: string, data: Record<string, unknown>): string {
    return template.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
      const keys = key.trim().split('.');
      let value: unknown = data;
      
      for (const k of keys) {
        value = (value as Record<string, unknown>)?.[k];
      }
      
      return value !== undefined ? String(value) : match;
    });
  }
}

// Main email service
export class EmailService {
  private provider: EmailProvider;
  private templateManager: EmailTemplateManager;

  constructor(provider?: EmailProvider) {
    this.provider = provider || new MockEmailProvider();
    this.templateManager = new EmailTemplateManager();
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    // Validate email addresses
    const recipients = Array.isArray(options.to) ? options.to : [options.to];
    for (const email of recipients) {
      if (!this.provider.validateEmail(email)) {
        logger.error('Invalid email address', {
          service: 'email',
          metadata: { email }
        });
        return false;
      }
    }

    // Render template if specified
    if (options.template && options.templateData) {
      const rendered = this.templateManager.renderTemplate(options.template, options.templateData);
      if (rendered) {
        options.subject = rendered.subject;
        options.html = rendered.html;
        options.text = rendered.text;
      }
    }

    return this.provider.sendEmail(options);
  }

  async sendContactConfirmation(email: string, name: string, subject: string, message: string): Promise<boolean> {
    return this.sendEmail({
      to: email,
      template: 'contact-confirmation',
      templateData: {
        name,
        subject,
        message
      }
    });
  }

  async sendContactNotification(contactData: Record<string, unknown>): Promise<boolean> {
    const notificationEmail = process.env.CONTACT_NOTIFICATION_EMAIL || 'team@vanhsya.com';
    
    return this.sendEmail({
      to: notificationEmail,
      template: 'contact-notification',
      templateData: {
        ...contactData,
        timestamp: new Date().toLocaleString()
      }
    });
  }

  addTemplate(name: string, template: EmailTemplate): void {
    this.templateManager.addTemplate(name, template);
  }
}

// Email service factory
export class EmailServiceFactory {
  static create(): EmailService {
    const environment = process.env.NODE_ENV;
    
    if (environment === 'production') {
      const sendGridApiKey = process.env.SENDGRID_API_KEY;
      const fromEmail = process.env.FROM_EMAIL || 'noreply@vanhsya.com';
      
      if (sendGridApiKey) {
        const provider = new SendGridEmailProvider(sendGridApiKey, fromEmail);
        return new EmailService(provider);
      }
    }
    
    // Default to mock provider for development
    return new EmailService(new MockEmailProvider());
  }
}

// Export default instance
export const emailService = EmailServiceFactory.create();
