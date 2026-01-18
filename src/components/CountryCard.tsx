import type { Country } from '../types';

interface CountryCardProps {
  country: Country;
  onClick: (country: Country) => void;
}

export const CountryCard = ({ country, onClick }: CountryCardProps) => {
  // Récupération du nom en français, ou fallback sur l'anglais
  const frenchName = country.translations?.fra?.common || country.name.common;

  return (
    <div
      className="group cursor-pointer flex flex-col gap-4"
      onClick={() => onClick(country)}
    >
      {/* Cadre Image */}
      <div className="aspect-[4/3] overflow-hidden bg-[#1E1E1E] relative rounded-sm shadow-sm">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
        <img
          src={country.flags.svg}
          alt={`Drapeau : ${frenchName}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
      </div>
      
      {/* Infos */}
      <div className="flex flex-col gap-1 pl-1">
        <h3 className="text-lg font-semibold text-neutral-200 group-hover:text-white transition-colors tracking-tight">
          {frenchName}
        </h3>
        
        <div className="flex gap-3 text-xs text-neutral-500 font-medium">
          <span className="bg-white/5 px-2 py-0.5 rounded">{country.cca3}</span>
          <span className="uppercase tracking-wider self-center">{country.region}</span>
        </div>
      </div>
    </div>
  );
};