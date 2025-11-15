import CountryPageTemplate from '@/components/CountryPageTemplate';
import { countryData } from '@/data/countryData';
import { CurrencyProvider } from '@/components/CurrencySelector';

export default function NewZealandPage() {
  return (
    <CurrencyProvider>
      <CountryPageTemplate countryData={countryData.newzealand} />
    </CurrencyProvider>
  );
}

export const metadata = {
  title: "New Zealand Immigration Services - VANHSYA Global Migration",
  description: "Expert New Zealand immigration services. Skilled Migrant Category, Work to Residence, Student Visa, and more. 93% success rate with professional guidance.",
  keywords: "new zealand immigration, new zealand visa, skilled migrant category, nz work visa, nz student visa, new zealand migration"
};
