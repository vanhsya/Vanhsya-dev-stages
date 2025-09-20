'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function USAPremiumPage() {
  const usaData = countryDataPremium.usa;

  if (!usaData) {
    return <div>Country data not found</div>;
  }

  return (
    <>
      <CountryPagePremiumTemplate countryData={usaData} />
      <FixedHomeButton />
    </>
  );
}