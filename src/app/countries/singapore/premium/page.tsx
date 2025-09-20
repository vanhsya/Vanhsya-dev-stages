'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function SingaporePremiumPage() {
  const singaporeData = countryDataPremium.singapore;

  if (!singaporeData) {
    return <div>Country data not found</div>;
  }

  return (
    <>
      <CountryPagePremiumTemplate countryData={singaporeData} />
      <FixedHomeButton />
    </>
  );
}