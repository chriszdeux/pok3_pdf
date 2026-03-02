export interface PokemonData {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
}

export const fetchPokemon = async (id: number): Promise<PokemonData> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon ${id}`);
  }
  return response.json();
};

export const fetchGeneration = async (start: number, end: number): Promise<PokemonData[]> => {
  const promises = [];
  for (let i = start; i <= end; i++) {
    promises.push(fetchPokemon(i));
  }
  return Promise.all(promises);
};
