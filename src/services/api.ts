import type { Country } from '../types';

const BASE_URL = 'https://restcountries.com/v3.1';

export const api = {
  getAllCountries: async (): Promise<Country[]> => {
    // The /all endpoint returns 400 sometimes, so we fetch by region instead
    const regions = ['africa', 'americas', 'asia', 'europe', 'oceania'];
    
    try {
      const responses = await Promise.all(
        regions.map(region => fetch(`${BASE_URL}/region/${region}`))
      );

      const results = await Promise.all(
        responses.map(async res => {
          if (!res.ok) return [];
          return res.json();
        })
      );

      // Flatten the array of arrays
      const allCountries = results.flat();

      // Remove potential duplicates based on cca3 code
      const uniqueCountries = Array.from(
        new Map(allCountries.map((c: Country) => [c.cca3, c])).values()
      );

      return uniqueCountries.sort((a: Country, b: Country) => 
        a.name.common.localeCompare(b.name.common)
      );
    } catch (error) {
      console.error('Error fetching countries by region:', error);
      throw new Error('Failed to fetch countries data');
    }
  },
  
  getCountryByName: async (name: string): Promise<Country[]> => {
    const response = await fetch(`${BASE_URL}/name/${name}`);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    return response.json();
  },

  getCountriesByRegion: async (region: string): Promise<Country[]> => {
    const response = await fetch(`${BASE_URL}/region/${region}`);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    return response.json();
  }
};