import { NextResponse } from 'next/server';
import { voucherService } from '@/lib/vouchers/service';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ success: false, error: 'Missing voucher id' }, { status: 400 });
    const result = voucherService.validateVoucher(id);
    return NextResponse.json({ success: true, ...result }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Validation failed' }, { status: 500 });
  }
}

