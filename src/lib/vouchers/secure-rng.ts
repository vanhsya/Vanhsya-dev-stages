import { randomBytes, createHash } from 'crypto';
import type { DiscountValue, VoucherPrize } from './types';

const DISCOUNTS: DiscountValue[] = [10, 15, 20];
const BENEFITS = [
  'Free consultation call',
  'Priority appointment scheduling',
  'Special offer on complete migration package'
];

function secureRandomIndex(length: number): number {
  // Use crypto.randomBytes to generate a secure random index
  const buf = randomBytes(4);
  const num = buf.readUInt32BE(0);
  return num % length;
}

function generateRewardCode(): string {
  const buf = randomBytes(6).toString('hex');
  return `V-${buf.toUpperCase()}`; // e.g. V-3FA7C1
}

export function pickSecurePrize(): VoucherPrize {
  // 70% discount, 30% benefit
  const mode = secureRandomIndex(10) < 7 ? 'discount' : 'benefit';

  if (mode === 'discount') {
    const discount = DISCOUNTS[secureRandomIndex(DISCOUNTS.length)];
    return {
      kind: 'discount',
      description: `${discount}% off visa processing`,
      discount,
      rewardCode: generateRewardCode()
    };
  }

  const benefit = BENEFITS[secureRandomIndex(BENEFITS.length)];
  return {
    kind: 'benefit',
    description: benefit,
    rewardCode: generateRewardCode()
  };
}

export function hashIdentity(identity: string): string {
  return createHash('sha256').update(identity.trim().toLowerCase()).digest('hex');
}

