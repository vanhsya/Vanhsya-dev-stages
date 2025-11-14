import { NextResponse } from 'next/server';
import { voucherService } from '@/lib/vouchers/service';

export async function GET() {
  try {
    const vouchers = voucherService.listVouchers();
    return NextResponse.json({ success: true, vouchers }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to list vouchers' }, { status: 500 });
  }
}

