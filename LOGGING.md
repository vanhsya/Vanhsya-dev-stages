# Logging Best Practices

## Objectives
 - Keep production consoles clean and free of noise
 - Capture actionable diagnostics with levels and context
 - Prevent leakage of sensitive data

## Framework
 - Use `src/lib/services/logger.ts` for all logging
 - Levels: `error`, `warn`, `info`, `debug`
 - Context: pass a short scope string (e.g., `payments`, `auth`, `consultation`)
 - Environment: logs print only in development; production retains entries without printing

## Usage
 - `logger.error(message, context, { error })`
 - `logger.warn(message, context, { metadata })`
 - `logger.info(message, context, { metadata })`
 - `logger.debug(message, context, { metadata })`
 - Set level: `logger.setLevel('warn')`

## Sensitive Data
 - Built-in redaction for keys like `password`, `token`, `authorization`, `cookie`, `email`, `phone`, `address`, `card`, `payment`, `iban`, `ssn`
 - Never pass raw request bodies or full objects; send minimal metadata

## Do
 - Include `context` for quick filtering
 - Log errors with stack where available
 - Use `info` sparingly; prefer `warn`/`error` for actionable items

## Don’t
 - Don’t use `console.*` in application code
 - Don’t log secrets or PII
 - Don’t spam logs on frequent endpoints (rate limits exist)

## Examples
 - `logger.error('Payment API error', 'payments', { error })`
 - `logger.warn('Toast system not initialized', 'toast')`
 - `logger.info('Booking confirmed', 'consultation', { metadata: { bookingId } })`

