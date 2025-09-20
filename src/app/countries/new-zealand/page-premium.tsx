'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';

export default function NewZealandPremiumPage() {
  const newZealandData = countryDataPremium.newZealand;

  if (!newZealandData) {
    return <div>Country data not found</div>;
  }

  return <CountryPagePremiumTemplate countryData={newZealandData} />;
}