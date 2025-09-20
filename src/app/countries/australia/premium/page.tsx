'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function AustraliaPremiumPage() {
  const australiaData = countryDataPremium.australia;

  if (!australiaData) {
    return <div>Country data not found</div>;
  }

  return (
    <>
      <CountryPagePremiumTemplate countryData={australiaData} />
      <FixedHomeButton />
    </>
  );
}