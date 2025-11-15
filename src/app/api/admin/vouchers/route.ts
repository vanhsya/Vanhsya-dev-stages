import { NextResponse } from 'next/server';
import { voucherService } from '@/lib/vouchers/service';
import { requireRole } from '@/lib/middleware/auth';

// Protect admin route with authentication and admin role requirement
export const GET = requireRole(['admin'])(async (request) => {
  try {
    const vouchers = voucherService.listVouchers();
    return NextResponse.json({ success: true, vouchers }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to list vouchers' }, { status: 500 });
  }
});

