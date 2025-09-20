'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function GermanyPremiumPage() {
  const germanyData = countryDataPremium.germany;

  if (!germanyData) {
    return <div>Country data not found</div>;
  }

  return (
    <>
      <CountryPagePremiumTemplate countryData={germanyData} />
      <FixedHomeButton />
    </>
  );
}