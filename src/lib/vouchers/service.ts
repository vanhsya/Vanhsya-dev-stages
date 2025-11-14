import { pickSecurePrize, hashIdentity } from './secure-rng';
import type { Voucher, RedemptionRecord } from './types';

// In-memory store for MVP; replace with database integration
const vouchers = new Map<string, Voucher>();
const redemptions: RedemptionRecord[] = [];

function nowISO(): string { return new Date().toISOString(); }
function addDays(days: number): string { return new Date(Date.now() + days * 86400000).toISOString(); }

function generateId(): string {
  return `VC-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
}

export const voucherService = {
  issueVoucher({ expiresInDays = 7, usageLimit = 1 }: { expiresInDays?: number; usageLimit?: number; }): Voucher {
    const prize = pickSecurePrize();
    const voucher: Voucher = {
      id: generateId(),
      prize,
      issuedAt: nowISO(),
      expiresAt: addDays(expiresInDays),
      usageLimit,
      redeemedCount: 0,
      status: 'active'
    };
    vouchers.set(voucher.id, voucher);
    return voucher;
  },

  getVoucher(id: string): Voucher | undefined {
    const v = vouchers.get(id);
    if (!v) return undefined;
    if (new Date(v.expiresAt).getTime() < Date.now() && v.status !== 'expired') {
      v.status = 'expired';
      vouchers.set(v.id, v);
    }
    return v;
  },

  validateVoucher(id: string): { valid: boolean; voucher?: Voucher; reason?: string } {
    const v = this.getVoucher(id);
    if (!v) return { valid: false, reason: 'not_found' };
    if (v.status === 'expired') return { valid: false, reason: 'expired' };
    if (v.redeemedCount >= v.usageLimit) return { valid: false, reason: 'limit_reached' };
    return { valid: true, voucher: v };
  },

  redeemVoucher(id: string, identity?: string): { success: boolean; voucher?: Voucher; error?: string } {
    const validation = this.validateVoucher(id);
    if (!validation.valid || !validation.voucher) {
      return { success: false, error: validation.reason || 'invalid' };
    }

    const v = validation.voucher;
    v.redeemedCount += 1;
    if (v.redeemedCount >= v.usageLimit) v.status = 'redeemed';
    vouchers.set(v.id, v);

    const record: RedemptionRecord = {
      voucherId: v.id,
      timestamp: nowISO(),
      userHash: identity ? hashIdentity(identity) : undefined
    };
    redemptions.push(record);

    return { success: true, voucher: v };
  },

  listVouchers(): Voucher[] {
    return Array.from(vouchers.values());
  },

  listRedemptions(): RedemptionRecord[] {
    return redemptions.slice();
  }
};

