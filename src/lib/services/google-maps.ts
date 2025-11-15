// Google Maps API integration service for Vanhsya backend
import { logger } from './logger';

export interface GoogleMapsConfig {
  apiKey: string;
}

export interface GeocodeResult {
  formatted_address: string;
  latitude: number;
  longitude: number;
  place_id: string;
  types: string[];
  address_components: {
    long_name: string;
    short_name: string;
    types: string[];
  }[];
}

export interface Country{
  name: string;
  code: string;
  capital?: string;
  region?: string;
  subregion?: string;
  currency?: string;
  languages?: string[];
  population?: number;
  flag?: string;
}

export interface ImmigrationProgram {
  name: string;
  description: string;
  requirements: string[];
}

export interface CountryLocation {
  latitude: number;
  longitude: number;
  name: string;
}

export interface ImmigrationCountry {
  id: string;
  name: string;
  flag: string;
  visaRequirements: {
    ease: number; // 1-10 scale
    processingTime: string;
    cost: string;
  };
  immigrationPrograms: ImmigrationProgram[];
  locations?: CountryLocation[];
}

export class GoogleMapsService {
  private apiKey: string;
  private baseURL: string = 'https://maps.googleapis.com/maps/api';
  private countries: Map<string, Country> = new Map();

  constructor(config: GoogleMapsConfig) {
    if (!config.apiKey) {
      throw new Error('Google Maps API key is required');
    }

    this.apiKey = config.apiKey;
    this.initializeCountries();
  }

  private initializeCountries(): void {
    // Initialize supported immigration countries
    const supportedCountries: Country[] = [
      {
        name: 'Canada',
        code: 'CA',
        capital: 'Ottawa',
        region: 'Americas',
        subregion: 'Northern America',
        currency: 'CAD',
        languages: ['English', 'French'],
        population: 37742154,
        flag: '🇨🇦'
      },
      {
        name: 'Australia',
        code: 'AU',
        capital: 'Canberra',
        region: 'Oceania',
        subregion: 'Australia and New Zealand',
        currency: 'AUD',
        languages: ['English'],
        population: 25499884,
        flag: '🇦🇺'
      },
      {
        name: 'United States',
        code: 'US',
        capital: 'Washington, D.C.',
        region: 'Americas',
        subregion: 'Northern America',
        currency: 'USD',
        languages: ['English'],
        population: 331002651,
        flag: '🇺🇸'
      },
      {
        name: 'United Kingdom',
        code: 'GB',
        capital: 'London',
        region: 'Europe',
        subregion: 'Northern Europe',
        currency: 'GBP',
        languages: ['English'],
        population: 67886011,
        flag: '🇬🇧'
      },
      {
        name: 'Germany',
        code: 'DE',
        capital: 'Berlin',
        region: 'Europe',
        subregion: 'Western Europe',
        currency: 'EUR',
        languages: ['German'],
        population: 83783942,
        flag: '🇩🇪'
      },
      {
        name: 'Singapore',
        code: 'SG',
        capital: 'Singapore',
        region: 'Asia',
        subregion: 'South-Eastern Asia',
        currency: 'SGD',
        languages: ['English', 'Mandarin', 'Malay', 'Tamil'],
        population: 5685807,
        flag: '🇸🇬'
      }
    ];

    supportedCountries.forEach(country => {
      this.countries.set(country.code.toLowerCase(), country);
      this.countries.set(country.name.toLowerCase(), country);
    });
  }

  // Geocode an address
  async geocodeAddress(address: string): Promise<GeocodeResult | null> {
    try {
      const encodedAddress = encodeURIComponent(address);
      const url = `${this.baseURL}/geocode/json?address=${encodedAddress}&key=${this.apiKey}`;

      const response = await fetch(url);
      
      if (!response.ok) {
        logger.error('Google Maps geocoding failed', {
          service: 'google-maps',
          error: new Error(`HTTP ${response.status}`),
          metadata: { address }
        });
        return null;
      }

      const data = await response.json();

      if (data.status !== 'OK' || !data.results || data.results.length === 0) {
        logger.warn('No geocoding results found', {
          service: 'google-maps',
          metadata: { 
            address,
            status: data.status,
            error_message: data.error_message
          }
        });
        return null;
      }

      const result = data.results[0];
      const location = result.geometry.location;

      logger.info('Address geocoded successfully', {
        service: 'google-maps',
        metadata: {
          address,
          formatted_address: result.formatted_address,
          latitude: location.lat,
          longitude: location.lng
        }
      });

      return {
        formatted_address: result.formatted_address,
        latitude: location.lat,
        longitude: location.lng,
        place_id: result.place_id,
        types: result.types,
        address_components: result.address_components
      };

    } catch (error) {
      logger.error('Geocoding request failed', {
        service: 'google-maps',
        error: error instanceof Error ? error : new Error(String(error)),
        metadata: { address }
      });
      return null;
    }
  }

  // Get country infoInformation
  getCountry(countryCodeOrName: string): Country| null {
    const normalized = countryCodeOrName.toLowerCase().trim();
    return this.countries.get(normalized) || null;
  }

  // Get all supported immigration countries
  getAllSupportedCountries(): ImmigrationCountry[] {
    const countries: ImmigrationCountry[] = [];

    for (const [key, country] of this.countries.entries()) {
      // Only add country codes (not alternate names)
      if (key === country.code.toLowerCase()) {
        countries.push({
          id: country.code.toLowerCase(),
          name: country.name,
          flag: country.flag || '🏳️',
          visaRequirements: this.getVisaRequirements(country.code),
          immigrationPrograms: this.getImmigrationPrograms(country.code),
          locations: this.getCountryLocations(country.code)
        });
      }
    }

    return countries.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Get visa requirements for a country
  private getVisaRequirements(countryCode: string): ImmigrationCountry['visaRequirements'] {
    const requirements: Record<string, ImmigrationCountry['visaRequirements']> = {
      'CA': {
        ease: 8,
        processingTime: '6-12 months',
        cost: '$1,050 - $2,300 CAD'
      },
      'AU': {
        ease: 7,
        processingTime: '4-8 months',
        cost: '$3,600 - $4,000 AUD'
      },
      'US': {
        ease: 5,
        processingTime: '6-18 months',
        cost: '$1,225 - $2,500 USD'
      },
      'GB': {
        ease: 6,
        processingTime: '8-12 weeks',
        cost: '£2,400 - £4,300 GBP'
      },
      'DE': {
        ease: 7,
        processingTime: '3-6 months',
        cost: '€3,000 - €5,000 EUR'
      },
      'SG': {
        ease: 9,
        processingTime: '2-4 months',
        cost: '$3,000 - $5,000 SGD'
      }
    };

    return requirements[countryCode] || {
      ease: 5,
      processingTime: '6-12 months',
      cost: 'Variable'
    };
  }

  // Get immigration programs for a country
  private getImmigrationPrograms(countryCode: string): ImmigrationProgram[] {
    const programs: Record<string, ImmigrationProgram[]> = {
      'CA': [
        {
          name: 'Express Entry',
          description: 'Points-based system for skilled workers',
          requirements: ['Education', 'Work Experience', 'Language Test', 'Age']
        },
        {
          name: 'Provincial Nominee Program',
          description: 'Province-specific nominations',
          requirements: ['Provincial connection', 'Skills', 'Work experience']
        },
        {
          name: 'Atlantic Immigration Program',
          description: 'For Atlantic provinces',
          requirements: ['Job offer', 'Education', 'Language']
        }
      ],
      'AU': [
        {
          name: 'Skilled Independent Visa',
          description: 'Points-based skilled migration',
          requirements: ['Skills Assessment', 'Points Test', 'Language Test', 'Age']
        },
        {
          name: 'Skilled Nominated Visa',
          description: 'State-nominated skilled migration',
          requirements: ['State nomination', 'Skills', 'Language']
        },
        {
          name: 'Employer Nomination Scheme',
          description: 'Employer-sponsored permanent residence',
          requirements: ['Job offer', 'Skills assessment', 'Age under 45']
        }
      ],
      'US': [
        {
          name: 'EB-1 Visa',
          description: 'Extraordinary ability or outstanding researcher',
          requirements: ['Extraordinary ability', 'International recognition']
        },
        {
          name: 'EB-2 Visa',
          description: 'Advanced degree or exceptional ability',
          requirements: ['Advanced degree', 'National interest waiver', 'Job offer']
        },
        {
          name: 'EB-3 Visa',
          description: 'Skilled workers, professionals, and other workers',
          requirements: ['Job offer', 'Skills or education', 'Labor certification']
        }
      ],
      'GB': [
        {
          name: 'Skilled Worker Visa',
          description: 'Work visa for skilled workers',
          requirements: ['Job offer', 'English language', 'Salary threshold']
        },
        {
          name: 'Global Talent Visa',
          description: 'For leaders or potential leaders in specific fields',
          requirements: ['Endorsement', 'Achievements', 'Background checks']
        },
        {
          name: 'Graduate Route',
          description: 'Post-study work visa',
          requirements: ['UK degree', 'Valid student visa', 'Graduate']
        }
      ],
      'DE': [
        {
          name: 'EU Blued',
          description: 'Highly skilled non-EU nationals',
          requirements: ['University degree', 'Job offer', 'Salary threshold']
        },
        {
          name: 'Skilled Worker Visa',
          description: 'For qualified professionals',
          requirements: ['Recognition of qualifications', 'Job offer', 'Language']
        },
        {
          name: 'Freelance Visa',
          description: 'For self-employed professionals',
          requirements: ['Business plan', 'Clients', 'Financial proof']
        }
      ],
      'SG': [
        {
          name: 'Employment Pass',
          description: 'For professionals, managers, executives',
          requirements: ['Job offer', 'Qualifications', 'Salary requirement']
        },
        {
          name: 'EntrePass',
          description: 'For entrepreneurs and innovators',
          requirements: ['Business plan', 'Funding', 'Innovation']
        },
        {
          name: 'Tech.Pass',
          description: 'For tech professionals and leaders',
          requirements: ['Tech background', 'Achievements', 'Salary']
        }
      ]
    };

    return programs[countryCode] || [];
  }

  // Get key locations for a country
  private getCountryLocations(countryCode: string): CountryLocation[] {
    const locations: Record<string, CountryLocation[]> = {
      'CA': [
        { latitude: 45.4215, longitude: -75.6972, name: 'Ottawa (Capital)' },
        { latitude: 43.6532, longitude: -79.3832, name: 'Toronto' },
        { latitude: 49.2827, longitude: -123.1207, name: 'Vancouver' },
        { latitude: 45.5017, longitude: -73.5673, name: 'Montreal' }
      ],
      'AU': [
        { latitude: -35.2809, longitude: 149.1300, name: 'Canberra (Capital)' },
        { latitude: -33.8688, longitude: 151.2093, name: 'Sydney' },
        { latitude: -37.8136, longitude: 144.9631, name: 'Melbourne' },
        { latitude: -27.4698, longitude: 153.0251, name: 'Brisbane' }
      ],
      'US': [
        { latitude: 38.9072, longitude: -77.0369, name: 'Washington, D.C.' },
        { latitude: 40.7128, longitude: -74.0060, name: 'New York City' },
        { latitude: 34.0522, longitude: -118.2437, name: 'Los Angeles' },
        { latitude: 41.8781, longitude: -87.6298, name: 'Chicago' }
      ]
    };

    return locations[countryCode] || [];
  }

  // Get nearby immigration-related services
  async getNearbyImmigrationServices(
    latitude: number,
    longitude: number,
    radius: number = 50000 // 50km default radius
  ): Promise<any[]> {
    try {
      const url = `${this.baseURL}/place/nearbysearch/json?` +
        `location=${latitude},${longitude}&` +
        `radius=${radius}&` +
        `type=lawyer&` +
        `key=${this.apiKey}`;

      const response = await fetch(url);
      
      if (!response.ok) {
        logger.error('Google Places search failed', {
          service: 'google-maps',
          error: new Error(`HTTP ${response.status}`)
        });
        return [];
      }

      const data = await response.json();

      if (data.status !== 'OK') {
        logger.warn('Places search failed', {
          service: 'google-maps',
          metadata: { status: data.status }
        });
        return [];
      }

      return data.results.map((place: any) => ({
        name: place.name,
        address: place.vicinity,
        raStarting: place.raStarting,
        price_level: place.price_level,
        place_id: place.place_id,
        location: place.geometry?.location
      }));

    } catch (error) {
      logger.error('Places search request failed', {
        service: 'google-maps',
        error: error instanceof Error ? error : new Error(String(error))
      });
      return [];
    }
  }

  // Generate static map URL
  generateStaticMapURL(
    center: { latitude: number; longitude: number },
    zoom: number = 10,
    size: string = '600x400',
    markers?: Array<{ latitude: number; longitude: number; label?: string }>
  ): string {
    let url = `${this.baseURL}/staticmap?` +
      `center=${center.latitude},${center.longitude}&` +
      `zoom=${zoom}&` +
      `size=${size}&` +
      `key=${this.apiKey}`;

    if (markers && markers.length > 0) {
      markers.forEach((marker, index) => {
        const label = marker.label || String.fromCharCode(65 + index); // A, B, C...
        url += `&markers=label:${label}|${marker.latitude},${marker.longitude}`;
      });
    }

    return url;
  }
}

// Google Maps service factory
export class GoogleMapsServiceFactory {
  static create(): GoogleMapsService | null {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    
    if (!apiKey || apiKey === 'your-google-maps-api-key-here') {
      logger.warn('Google Maps API key not configured', {
        service: 'google-maps',
        metadata: { action: 'Location features will be limited' }
      });
      return null;
    }

    try {
      return new GoogleMapsService({ apiKey });
    } catch (error) {
      logger.error('Failed to create Google Maps service', {
        service: 'google-maps',
        error: error instanceof Error ? error : new Error(String(error))
      });
      return null;
    }
  }
}

// Export default instance
export const googleMapsService = GoogleMapsServiceFactory.create();