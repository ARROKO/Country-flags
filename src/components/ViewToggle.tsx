import { Database, Gamepad2 } from 'lucide-react';

interface ViewToggleProps {
  currentView: 'explorer' | 'game';
  onViewChange: (view: 'explorer' | 'game') => void;
}

export const ViewToggle = ({ currentView, onViewChange }: ViewToggleProps) => {
  return (
    <div className="flex border-b border-neutral-800 mb-8">
      <button
        onClick={() => onViewChange('explorer')}
        className={`flex items-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors border-b-2 ${
          currentView === 'explorer'
            ? 'border-white text-white'
            : 'border-transparent text-neutral-500 hover:text-neutral-300'
        }`}
      >
        <Database size={16} />
        Base de Données
      </button>
      
      <button
        onClick={() => onViewChange('game')}
        className={`flex items-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors border-b-2 ${
          currentView === 'game'
            ? 'border-white text-white'
            : 'border-transparent text-neutral-500 hover:text-neutral-300'
        }`}
      >
        <Gamepad2 size={16} />
        Entraînement
      </button>
    </div>
  );
};
