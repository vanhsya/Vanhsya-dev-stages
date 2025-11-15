import { authenticate } from '@/lib/middleware/auth'

const SECRET = process.env.JWT_SECRET || 'test-secret'

function makeRequest(headers: Record<string, string>) {
  return { headers: new Headers(headers) } as any
}

describe('authenticate', () => {
  beforeAll(() => {
    process.env.JWT_SECRET = SECRET
  })

  it('fails when no token provided', async () => {
    const req = makeRequest({})
    const res = await authenticate(req)
    expect(res.success).toBe(false)
    expect(res.error).toBe('No token provided')
  })

  it('succeeds with a valid token', async () => {
    const jwt = await import('jsonwebtoken')
    const token = jwt.sign({ userId: 'u2', email: 'x@y.com', role: 'user' }, SECRET, { expiresIn: '1h' })
    const req = makeRequest({ authorization: `Bearer ${token}` })
    const res = await authenticate(req)
    expect(res.success).toBe(true)
    expect(res.user).toMatchObject({ id: 'u2', email: 'x@y.com', role: 'user' })
  })
})
