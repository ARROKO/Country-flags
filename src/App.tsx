import { useState } from 'react';
import { SearchFilter } from './components/SearchFilter';
import { CountryCard } from './components/CountryCard';
import { Loader } from './components/Loader';
import { DetailModal } from './components/DetailModal';
import { ViewToggle } from './components/ViewToggle';
import { GameMode } from './components/GameMode';
import { useCountries } from './hooks/useCountries';
import type { Country } from './types';

function App() {
  const { 
    countries, 
    loading, 
    error,
    searchTerm, 
    setSearchTerm, 
    selectedRegion, 
    setSelectedRegion 
  } = useCountries();

  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [viewMode, setViewMode] = useState<'explorer' | 'game'>('explorer');

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#121212]">
        <div className="text-center">
          <p className="text-red-500 font-mono mb-4 uppercase tracking-widest">Erreur Système</p>
          <p className="text-neutral-500 mb-6 text-sm">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="border border-white/20 text-white px-6 py-2 hover:bg-white hover:text-black transition-colors uppercase text-xs font-bold tracking-widest"
          >
            Recharger la page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-gray-200 font-sans selection:bg-white selection:text-black">
      
      <main className="container max-w-[1600px] mx-auto px-6 py-8">
        
        {/* Navigation des modes */}
        <ViewToggle currentView={viewMode} onViewChange={setViewMode} />

        {loading ? (
          <Loader />
        ) : (
          <>
            {/* MODE EXPLORER */}
            {viewMode === 'explorer' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <SearchFilter 
                  searchTerm={searchTerm} 
                  setSearchTerm={setSearchTerm}
                  selectedRegion={selectedRegion}
                  setSelectedRegion={setSelectedRegion}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-6 gap-y-12">
                  {countries.map((country) => (
                    <CountryCard 
                      key={country.cca3} 
                      country={country} 
                      onClick={setSelectedCountry} 
                    />
                  ))}
                </div>

                {countries.length === 0 && (
                  <div className="py-40 border-t border-neutral-800 mt-10">
                    <p className="text-3xl font-light text-neutral-600 text-center uppercase tracking-widest">
                      Aucun résultat trouvé
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* MODE JEU */}
            {viewMode === 'game' && (
              <GameMode countries={countries} />
            )}
          </>
        )}
      </main>

      <DetailModal 
        country={selectedCountry} 
        onClose={() => setSelectedCountry(null)} 
      />
    </div>
  );
}

export default App;
