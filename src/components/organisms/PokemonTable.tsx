import React from 'react';
import { PokemonData } from '../../services/pokeApi';

interface PokemonTableProps {
  pokemons: PokemonData[];
}

export const PokemonTable: React.FC<PokemonTableProps> = ({ pokemons }) => {
  return (
    <div className="w-full overflow-x-auto bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
      <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-800 uppercase text-xs tracking-wider">
          <tr>
            <th className="p-4 w-20 text-center">ID</th>
            <th className="p-4 w-24">Sprite</th>
            <th className="p-4">Pokémon</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {pokemons.map(p => (
            <tr 
              key={p.id} 
              className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
            >
              <td className="p-4 text-center font-mono">#{String(p.id).padStart(4, '0')}</td>
              <td className="p-4">
                <img src={p.sprites.front_default} alt={p.name} className="w-10 h-10 object-contain mx-auto" crossOrigin="anonymous" loading="lazy" />
              </td>
              <td className="p-4 font-bold capitalize">{p.name.replace('-', ' ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
