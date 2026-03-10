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
  const limit = end - start + 1;
  const offset = start - 1;
  
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch generation ${start}-${end}`);
  }
  
  const data = await response.json();
  
  return data.results.map((pokemon: { name: string; url: string }) => {
    // Extract ID from URL (e.g., "https://pokeapi.co/api/v2/pokemon/1/")
    const urlParts = pokemon.url.split('/').filter(Boolean);
    const id = parseInt(urlParts[urlParts.length - 1], 10);
    
    return {
      id,
      name: pokemon.name,
      sprites: {
        front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        other: {
          'official-artwork': {
            front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
          }
        }
      }
    };
  });
};
