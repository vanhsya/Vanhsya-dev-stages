import { middleware } from '../../middleware'

function req(pathname: string, method = 'GET', origin?: string) {
  const headers = new Headers()
  if (origin) headers.set('origin', origin)
  return { nextUrl: { pathname }, method, headers } as any
}

describe('CORS middleware', () => {
  it('allows all origins when allowlist empty', () => {
    delete process.env.ALLOWED_ORIGINS
    const res = middleware(req('/api/test'))
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('*')
  })

  it('reflects origin when in allowlist', () => {
    process.env.ALLOWED_ORIGINS = 'https://example.com'
    const res = middleware(req('/api/test', 'GET', 'https://example.com'))
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://example.com')
  })

  it('returns 204 for OPTIONS', () => {
    const r = middleware(req('/api/test', 'OPTIONS', 'https://example.com'))
    expect(r.status).toBe(204)
  })
})
