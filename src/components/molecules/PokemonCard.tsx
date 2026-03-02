import React from 'react';
import { PokemonData } from '../../services/pokeApi';
import { Typography } from '../atoms/Typography';

interface PokemonCardProps {
  pokemon: PokemonData;
  generation: {
    region: string;
    year: string;
  };
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, generation }) => {
  const artwork = pokemon.sprites.other['official-artwork']?.front_default || pokemon.sprites.front_default;
  const name = pokemon.name.replace('-', ' ');

  return (
    <div className="bg-white border border-slate-200 rounded-[8px] p-5 flex flex-col h-full relative overflow-hidden">
      {/* Pokedex Number */}
      <div className="text-right font-mono text-[9px] font-black text-slate-300">
        #{String(pokemon.id).padStart(4, '0')}
      </div>

      {/* Main Art */}
      <div className="flex-grow flex items-center justify-center min-h-0 py-2">
        <img 
          src={artwork} 
          alt={name}
          className="max-h-full max-w-full object-contain"
          crossOrigin="anonymous"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col items-center pt-2">
        <Typography variant="h3" className="w-full">
          {name}
        </Typography>
        
        {/* Red Bar */}
        <div className="w-3/4 h-1 bg-red-600 rounded-full my-3"></div>

        {/* Footer */}
        <Typography variant="caption" className="text-center">
          EDICIÓN LIMITADA {generation.region} • {generation.year}/2025
        </Typography>
      </div>
    </div>
  );
};
