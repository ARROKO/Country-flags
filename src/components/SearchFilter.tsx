import { Search } from 'lucide-react';

interface SearchFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
}

// Mapping pour l'affichage (Clé API -> Affichage Français)
const regionMapping: { [key: string]: string } = {
  'All': 'Tout',
  'Africa': 'Afrique',
  'Americas': 'Amériques',
  'Asia': 'Asie',
  'Europe': 'Europe',
  'Oceania': 'Océanie'
};

const regions = Object.keys(regionMapping);

export const SearchFilter = ({ 
  searchTerm, 
  setSearchTerm, 
  selectedRegion, 
  setSelectedRegion 
}: SearchFilterProps) => {
  return (
    <div className="flex flex-col gap-8 mb-16 pt-8">
      
      {/* Container Principal de Recherche */}
      <div className="w-full max-w-3xl">
        <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-3 pl-1">
          Rechercher dans la base
        </label>
        
        <div className="relative group">
          {/* Fond du champ de recherche */}
          <div className="absolute inset-0 bg-white/5 rounded-lg transition-colors group-focus-within:bg-white/10"></div>
          
          <div className="relative flex items-center px-6 py-4">
            <Search className="text-neutral-400 w-6 h-6 mr-4 group-focus-within:text-white transition-colors" />
            
            <input
              type="text"
              placeholder="Trouver un pays (ex: Japon, France...)"
              className="w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-xl md:text-2xl font-light text-white placeholder-neutral-500 p-0 tracking-wide"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {/* Ligne de focus animée en bas */}
          <div className="absolute bottom-0 left-0 h-[2px] bg-white w-0 transition-all duration-500 group-focus-within:w-full"></div>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest pl-1">
          Filtrer par continent
        </span>
        <div className="flex flex-wrap gap-2">
          {regions.map((regionKey) => (
            <button
              key={regionKey}
              onClick={() => setSelectedRegion(regionKey)}
              className={`px-5 py-2 rounded-md text-sm font-medium transition-all duration-200 border ${
                selectedRegion === regionKey
                  ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.1)]'
                  : 'bg-transparent text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-white'
              }`}
            >
              {regionMapping[regionKey]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
