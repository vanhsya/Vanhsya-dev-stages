import { NextResponse } from 'next/server';
import { voucherService } from '@/lib/vouchers/service';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { expiresInDays = 7, usageLimit = 1 } = body || {};
    const voucher = voucherService.issueVoucher({ expiresInDays, usageLimit });
    return NextResponse.json({ success: true, voucher }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to issue voucher' }, { status: 500 });
  }
}

