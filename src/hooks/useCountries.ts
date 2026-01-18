import { useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import type { Country } from '../types';

export const useCountries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const data = await api.getAllCountries();
        console.log('Fetched countries:', data.length); // Debug log
        setCountries(data);
      } catch (err) {
        console.error('Error fetching countries:', err); // Debug log
        setError('Failed to fetch countries');
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = useMemo(() => {
    return countries.filter(country => {
      const frenchName = country.translations?.fra?.common || country.name.common;
      const matchesSearch = frenchName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRegion = selectedRegion === 'All' || country.region.includes(selectedRegion);
      
      return matchesSearch && matchesRegion;
    });
  }, [countries, searchTerm, selectedRegion]);

  return {
    countries: filteredCountries,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    selectedRegion,
    setSelectedRegion
  };
};
