import { NextResponse } from 'next/server'
import { GET } from '@/app/api/ai/heartbeat/route'

describe('AI heartbeat API', () => {
  it('returns singleton running status', async () => {
    const res = (await GET()) as NextResponse
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.ai).toBe('singleton')
    expect(json.status).toBe('running')
  })
})