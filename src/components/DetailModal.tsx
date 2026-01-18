import { X, ArrowUpRight } from 'lucide-react';
import type { Country } from '../types';

interface DetailModalProps {
  country: Country | null;
  onClose: () => void;
}

export const DetailModal = ({ country, onClose }: DetailModalProps) => {
  if (!country) return null;

  // Données localisées
  const nameCommon = country.translations?.fra?.common || country.name.common;
  const nameOfficial = country.translations?.fra?.official || country.name.official;

  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  const currencies = country.currencies 
    ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(', ')
    : 'N/A';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8 transition-all duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#18181b] w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl animate-in fade-in zoom-in-95 duration-300 flex flex-col md:flex-row overflow-hidden ring-1 ring-white/10"
      >
          
        {/* Colonne Image */}
        <div className="w-full md:w-2/5 relative min-h-[300px] md:min-h-full">
            <img
            src={country.flags.svg}
            alt={nameCommon}
            className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181b] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#18181b]/50"></div>
            
            <button
                onClick={onClose}
                className="absolute top-4 left-4 md:hidden p-2 bg-black/50 rounded-full text-white backdrop-blur-md"
            >
                <X size={20} />
            </button>
        </div>

        {/* Colonne Contenu */}
        <div className="w-full md:w-3/5 p-8 md:p-12 relative bg-[#18181b]">
            <button
                onClick={onClose}
                className="hidden md:block absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
                <X size={24} className="text-neutral-400 hover:text-white" />
            </button>

            <div className="mb-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                {nameCommon}
                </h2>
                <p className="text-indigo-400 font-medium tracking-wide">
                {nameOfficial}
                </p>
            </div>

            <div className="space-y-8">
            <Section title="Géographie">
                <Row label="Capitale" value={country.capital?.[0]} />
                <Row label="Région" value={`${country.region} • ${country.subregion || ''}`} />
                <div className="pt-2">
                    <a 
                    href={country.maps?.googleMaps} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-indigo-400 transition-colors border-b border-white/20 hover:border-indigo-400 pb-0.5"
                    >
                    Voir sur la carte <ArrowUpRight size={14} />
                    </a>
                </div>
            </Section>

            <Section title="Détails & Culture">
                <Row label="Population" value={country.population.toLocaleString('fr-FR')} />
                <Row label="Langues" value={languages} />
                <Row label="Monnaies" value={currencies} />
                <Row label="Frontières" value={country.borders?.join(', ') || 'Aucune (Île)'} />
            </Section>
            </div>
            
            <div className="mt-12 pt-6 border-t border-white/5 flex justify-between items-center text-xs font-mono text-neutral-500">
                <span>ISO 3166-1 ALPHA-3</span>
                <span className="bg-white/5 px-2 py-1 rounded text-neutral-300">{country.cca3}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div>
    <h4 className="text-neutral-500 text-xs font-bold uppercase tracking-wider mb-4">{title}</h4>
    <div className="space-y-3">
      {children}
    </div>
  </div>
);

const Row = ({ label, value }: { label: string, value?: string }) => {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[100px_1fr] gap-4 text-sm">
      <span className="text-neutral-400">{label}</span>
      <span className="text-neutral-200 font-medium">{value}</span>
    </div>
  );
};