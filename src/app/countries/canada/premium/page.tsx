'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function CanadaPremiumPage() {
  const canadaData = countryDataPremium.canada;

  if (!canadaData) {
    return <div>Country data not found</div>;
  }

  return (
    <>
      <CountryPagePremiumTemplate countryData={canadaData} />
      <FixedHomeButton />
    </>
  );
}