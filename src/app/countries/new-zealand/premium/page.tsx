'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function NewZealandPremiumPage() {
  const newZealandData = countryDataPremium['new-zealand'];

  if (!newZealandData) {
    return <div>Country data not found</div>;
  }

  return (
    <>
      <CountryPagePremiumTemplate countryData={newZealandData} />
      <FixedHomeButton />
    </>
  );
}