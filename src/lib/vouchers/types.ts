export type PrizeKind = 'discount' | 'benefit';

export type DiscountValue = 10 | 15 | 20;

export interface VoucherPrize {
  kind: PrizeKind;
  description: string;
  discount?: DiscountValue;
  rewardCode: string; // used for verification/matching
}

export interface Voucher {
  id: string;
  prize: VoucherPrize;
  issuedAt: string;
  expiresAt: string;
  usageLimit: number; // total allowed redemptions
  redeemedCount: number;
  status: 'active' | 'expired' | 'redeemed';
}

export interface RedemptionRecord {
  voucherId: string;
  timestamp: string;
  userHash?: string; // hashed email/phone for uniqueness
  metadata?: Record<string, unknown>;
}

