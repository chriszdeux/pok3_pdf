'use client';

import React, { useState, useRef, useMemo } from 'react';
import { MainLayout } from '../src/components/templates/MainLayout';
import { Navbar } from '../src/components/organisms/Navbar';
import { RegionSelector } from '../src/components/organisms/RegionSelector';
import { CardGrid } from '../src/components/organisms/CardGrid';
import { PokemonTable } from '../src/components/organisms/PokemonTable';
import { AuthModal } from '../src/components/organisms/AuthModal';
import { BackgroundAnimation } from '../src/components/organisms/BackgroundAnimation';
import { Spinner } from '../src/components/atoms/Spinner';
import { Typography } from '../src/components/atoms/Typography';
import { usePokemon } from '../src/hooks/usePokemon';
import { usePdfExport } from '../src/hooks/usePdfExport';
import { GENERATIONS, CARDS_PER_PAGE } from '../src/utils/constants';
import { LayoutGrid, List } from 'lucide-react';

type ViewMode = 'grid' | 'table';

export default function Home() {
  const [selectedGenId, setSelectedGenId] = useState(GENERATIONS[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [authOpen, setAuthOpen] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const { pokemon, loading, error } = usePokemon(selectedGenId);
  const selectedGen = GENERATIONS.find(g => g.id === selectedGenId) || GENERATIONS[0];
  
  const { downloadPDF, exporting, cooldownRemaining } = usePdfExport({
    printRef,
    regionName: selectedGen.region
  });

  const pages = useMemo(() => {
    const p = [];
    for (let i = 0; i < pokemon.length; i += CARDS_PER_PAGE) {
      p.push(pokemon.slice(i, i + CARDS_PER_PAGE));
    }
    return p;
  }, [pokemon]);

  return (
    <MainLayout
      navbar={
        <Navbar 
          onDownload={downloadPDF} 
          isDownloading={exporting} 
          isDisabled={loading || !!error || pokemon.length === 0}
          cooldownRemaining={cooldownRemaining}
          onOpenAuth={() => setAuthOpen(true)}
        />
      }
    >
      <RegionSelector 
        selectedGenId={selectedGenId}
        onSelect={(id) => setSelectedGenId(id)}
      />

      <BackgroundAnimation pokemons={pokemon} />

      <div className="flex items-center justify-between mb-6 max-w-2xl mx-auto px-4 md:px-0">
        <Typography variant="body" className="font-bold text-sm">
          Total: {pokemon.length} Pokémon
        </Typography>

        <div className="flex bg-white dark:bg-slate-800 rounded-lg p-1 shadow-sm border border-slate-200 dark:border-slate-700">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
          >
            <LayoutGrid size={18} />
          </button>
          <button 
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-md transition-all ${viewMode === 'table' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Spinner size={40} className="text-indigo-600" />
          <Typography variant="subtitle">Cargando región...</Typography>
        </div>
      ) : error ? (
        <div className="text-center text-red-500 py-20 font-bold">
          {error}
        </div>
      ) : (
        <>
          <div className={`${viewMode === 'grid' ? 'block' : 'hidden'} relative z-10`}>
            <div ref={printRef}>
              <CardGrid 
                pages={pages} 
                generation={selectedGen} 
              />
            </div>
          </div>
          
          <div className={`${viewMode === 'table' ? 'block' : 'hidden'} max-w-4xl mx-auto relative z-10`}>
            <PokemonTable 
              pokemons={pokemon} 
            />
          </div>
        </>
      )}

      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
    </MainLayout>
  );
}
