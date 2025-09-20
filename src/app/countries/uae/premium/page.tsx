'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function UAEPremiumPage() {
  const uaeData = countryDataPremium.uae;

  if (!uaeData) {
    return <div>Country data not found</div>;
  }

  return (
    <>
      <CountryPagePremiumTemplate countryData={uaeData} />
      <FixedHomeButton />
    </>
  );
}