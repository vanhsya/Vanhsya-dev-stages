import { NextResponse } from 'next/server';
import { voucherService } from '@/lib/vouchers/service';
import { aiMonitor } from '@/lib/services/ai-monitor';
import { enhancedEmailService } from '@/lib/services/enhanced-email';
import { requireAuth } from '@/lib/middleware/auth';

// Protect voucher redemption with authentication
export const POST = requireAuth(async (request) => {
  try {
    const body = await request.json().catch(() => ({}));
    const { id, identity, email, phone } = body || {};
    if (!id) return NextResponse.json({ success: false, error: 'Missing voucher id' }, { status: 400 });
    const result = await voucherService.redeemVoucher(id, identity);

    if (result.success) {
      aiMonitor.recordEvent('voucher_redeemed', { id, identityMasked: !!identity });

      if (email && typeof email === 'string' && result.voucher) {
        await enhancedEmailService.sendEmail({
          to: email,
          subject: 'Your VANHSYA Voucher Confirmation',
          html: `<p>Congratulations! Your voucher <strong>${id}</strong> is confirmed.</p>
                 <p>Reward: ${result.voucher.prize.description}</p>
                 <p>Code: <strong>${result.voucher.prize.rewardCode}</strong></p>
                 <p>Expires: ${new Date(result.voucher.expiresAt).toLocaleString()}</p>`
        });
      }
      return NextResponse.json({ success: true, voucher: result.voucher }, { status: 200 });
    } else {
      return NextResponse.json({ success: false, error: result.error || 'redeem_failed' }, { status: 400 });
    }
  } catch (error) {
    aiMonitor.recordError(error instanceof Error ? error : new Error(String(error)), { route: 'voucher_redeem' });
    return NextResponse.json({ success: false, error: 'Redeem failed' }, { status: 500 });
  }
});
