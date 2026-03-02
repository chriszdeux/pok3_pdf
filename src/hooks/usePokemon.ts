import { useState, useEffect } from 'react';
import { fetchGeneration, PokemonData } from '../services/pokeApi';
import { GENERATIONS } from '../utils/constants';

export const usePokemon = (genId: number) => {
  const [pokemon, setPokemon] = useState<PokemonData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      setLoading(true);
      setError(null);
      const generation = GENERATIONS.find(g => g.id === genId) || GENERATIONS[0];

      try {
        const data = await fetchGeneration(generation.start, generation.end);
        if (mounted) {
          setPokemon(data);
        }
      } catch (err) {
        if (mounted) {
          setError('Error loading Pokémon');
          console.error(err);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => { mounted = false; };
  }, [genId]);

  return { pokemon, loading, error };
};
