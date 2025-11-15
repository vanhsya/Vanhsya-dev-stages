const SECRET = 'test-secret'

describe('TokenManager', () => {
  it('verifies a token signed with the same secret', async () => {
    process.env.JWT_SECRET = SECRET
    jest.resetModules()
    const { TokenManager } = await import('@/lib/security/auth')
    const payload = { userId: 'u1', email: 'a@b.com', role: 'admin' }
    const token = await (await import('jsonwebtoken')).sign(payload, SECRET, { expiresIn: '1h' })
    const result = TokenManager.verifyToken(token)
    expect(result.valid).toBe(true)
    expect(result.payload).toMatchObject(payload)
  })

  it('returns invalid on malformed token', async () => {
    process.env.JWT_SECRET = SECRET
    jest.resetModules()
    const { TokenManager } = await import('@/lib/security/auth')
    const result = TokenManager.verifyToken('invalid.token.here')
    expect(result.valid).toBe(false)
    expect(result.error).toBe('Invalid token')
  })
})