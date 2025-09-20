'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';

export default function UKPremiumPage() {
  const ukData = countryDataPremium.uk;

  if (!ukData) {
    return <div>Country data not found</div>;
  }

  return <CountryPagePremiumTemplate countryData={ukData} />;
}
