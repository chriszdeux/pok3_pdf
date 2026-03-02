import React from 'react';
import { PokemonData } from '../../services/pokeApi';
import { PokemonCard } from '../molecules/PokemonCard';

interface CardGridProps {
  pages: PokemonData[][];
  generation: any;
}

export const CardGrid: React.FC<CardGridProps> = ({ pages, generation }) => {
  return (
    <div className="flex flex-col items-center gap-10 pb-10 overflow-x-auto print-container">
      {pages.map((pagePokemon, pageIdx) => (
        <div 
          key={`${generation.id}-${pageIdx}`} 
          className="pdf-page bg-white shadow-xl flex-shrink-0"
          style={{ width: '210mm', height: '297mm', padding: '10mm', boxSizing: 'border-box' }}
        >
          <div className="grid grid-cols-3 grid-rows-3 gap-4 h-full">
            {pagePokemon.map((p) => (
              <PokemonCard key={p.id} pokemon={p} generation={generation} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
