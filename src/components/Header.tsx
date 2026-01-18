import { Globe2, Sparkles } from 'lucide-react';

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 py-4 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="glass-panel rounded-2xl px-6 h-20 flex items-center justify-between shadow-lg shadow-black/20">
          <div className="flex items-center gap-3 group cursor-default">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Globe2 className="w-8 h-8 text-cyan-400 relative z-10 transform group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                World<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Explorer</span>
              </h1>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-400 bg-slate-800/50 py-2 px-4 rounded-full border border-white/5">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>Premium Edition</span>
          </div>
        </div>
      </div>
    </header>
  );
};