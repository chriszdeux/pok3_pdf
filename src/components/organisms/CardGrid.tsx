import React from 'react';
import { PokemonData } from '../../services/pokeApi';
import { PokemonCard } from '../molecules/PokemonCard';
import { Generation } from '../../utils/constants';

interface CardGridProps {
  pages: PokemonData[][];
  generation: Generation;
}

export const CardGrid: React.FC<CardGridProps> = ({ 
  pages, 
  generation
}) => {
  return (
    <div className="w-full relative">
      <div className="text-center md:hidden mb-4 text-[10px] font-bold text-slate-400 flex items-center justify-center gap-2">
        <span className="animate-pulse">👈</span>
        DESLIZA PARA VER LA PÁGINA COMPLETA
        <span className="animate-pulse">👉</span>
      </div>
      <div className="flex flex-col md:items-center gap-10 pb-10 overflow-x-auto print-container">
        {pages.map((pagePokemon, pageIdx) => (
          <div 
            key={`${generation.id}-${pageIdx}`} 
            className="pdf-page bg-white shadow-xl flex-shrink-0 mx-auto md:mx-0"
            style={{ width: '210mm', height: '297mm', padding: '10mm', boxSizing: 'border-box' }}
          >
            <div className="grid grid-cols-3 grid-rows-3 gap-4 h-full">
              {pagePokemon.map((p) => (
                <div key={p.id} className="relative group h-full">
                  <PokemonCard pokemon={p} generation={generation} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
