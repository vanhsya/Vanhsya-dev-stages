import { withAuth } from '@/lib/api/base'

const SECRET = process.env.JWT_SECRET || 'test-secret'

function makeRequest(headers: Record<string, string>) {
  return { headers: new Headers(headers) } as any
}

describe('withAuth', () => {
  beforeAll(() => {
    process.env.JWT_SECRET = SECRET
  })

  it('rejects when missing authorization header', async () => {
    const handler = withAuth(async () => new Response('ok'))
    await expect(handler(makeRequest({}))).rejects.toThrow('Missing or invalid authorization header')
  })

  it('allows valid token', async () => {
    const jwt = await import('jsonwebtoken')
    const token = jwt.sign({ userId: 'u3', email: 'u3@x.com', role: 'user' }, SECRET, { expiresIn: '1h' })
    const handler = withAuth(async () => new Response('ok'))
    const res: Response = await handler(makeRequest({ authorization: `Bearer ${token}` }))
    expect(res).toBeInstanceOf(Response)
  })
})
