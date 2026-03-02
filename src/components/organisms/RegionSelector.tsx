import React from 'react';
import { ChevronDown } from 'lucide-react';
import { GENERATIONS } from '../../utils/constants';

interface RegionSelectorProps {
  selectedGenId: number;
  onSelect: (id: number) => void;
}

export const RegionSelector: React.FC<RegionSelectorProps> = ({ selectedGenId, onSelect }) => {
  return (
    <header className="mb-6 sm:mb-10 text-center max-w-2xl mx-auto px-4 sm:px-0">
      <h2 className="text-2xl sm:text-3xl font-black mb-4 tracking-tight">Tu álbum de Pokémon</h2>
      <div className="relative inline-block w-full max-w-xs">
        <select 
          aria-label="Seleccionar región"
          value={selectedGenId}
          onChange={(e) => onSelect(parseInt(e.target.value))}
          className="w-full appearance-none bg-white border border-slate-300 px-4 py-3 rounded-[8px] font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
        >
          {GENERATIONS.map(gen => (
            <option key={gen.id} value={gen.id}>{gen.name}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
      </div>
    </header>
  );
};
