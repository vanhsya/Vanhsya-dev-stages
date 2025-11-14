// Security sanitization utilities
export class SecuritySanitizer {
  // Sanitize HTML content to preventSS
  static sanitizeHtml(input: string): string {
    if (typeof window !== 'undefined') {
      // Client-side: Use DOMParser for basic sanitization
      const doc = new DOMParser().parseFromString(input, 'text/html');
      return doc.body.textContent || '';
    }
    // Server-side: Strip all HTML tags
    return input.replace(/<[^>]*>/g, '');
  }

  // Sanitize log inputs to prevent log injection
  static sanitizeLog(input: string): string {
    return input.replace(/[\r\n\t]/g, ' ').substring(0, 1000);
  }

  // Sanitize SQL inputs (basic protection)
  static sanitizeSql(input: string): string {
    return input.replace(/['"\\;]/g, '');
  }

  // Validate and sanitize URLs to prevent SSRF
  static sanitizeUrl(url: string): string | null {
    try {
      const parsed = new URL(url);
      // Only allow http/https protocols
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return null;
      }
      // Block private IP ranges
      const hostname = parsed.hostname;
      if (
        hostname === 'localhost' ||
        hostname.startsWith('127.') ||
        hostname.startsWith('10.') ||
        hostname.startsWith('192.168.') ||
        hostname.startsWith('169.254.') ||
        hostname === '::1'
      ) {
        return null;
      }
      return parsed.toString();
    } catch {
      return null;
    }
  }

  // Sanitize general user input
  static sanitizeInput(input: string): string {
    return input
      .replace(/[<>'"&]/g, (char) => {
        const entities: Record<string, string> = {
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#x27;',
          '&': '&amp;'
        };
        return entities[char] || char;
      })
      .substring(0, 1000);
  }

  // Validate email format
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
  }

  // Validate phone number format
  static isValid(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,15}$/;
    return phoneRegex.test(phone);
  }
}

// Timing-safe string comparison to prevent timing attacks
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  
  return result === 0;
}