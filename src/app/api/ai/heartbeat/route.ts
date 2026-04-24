import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ success: true, ai: 'singleton', status: 'running' })
}