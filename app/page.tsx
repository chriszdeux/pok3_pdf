'use client';

import React, { useState, useRef } from 'react';
import { MainLayout } from '../src/components/templates/MainLayout';
import { Navbar } from '../src/components/organisms/Navbar';
import { RegionSelector } from '../src/components/organisms/RegionSelector';
import { CardGrid } from '../src/components/organisms/CardGrid';
import { Spinner } from '../src/components/atoms/Spinner';
import { Typography } from '../src/components/atoms/Typography';
import { usePokemon } from '../src/hooks/usePokemon';
import { usePdfExport } from '../src/hooks/usePdfExport';
import { GENERATIONS, CARDS_PER_PAGE } from '../src/utils/constants';

export default function Home() {
  const [selectedGenId, setSelectedGenId] = useState(GENERATIONS[0].id);
  const printRef = useRef<HTMLDivElement>(null);

  const { pokemon, loading, error } = usePokemon(selectedGenId);
  
  const selectedGen = GENERATIONS.find(g => g.id === selectedGenId) || GENERATIONS[0];
  
  const { downloadPDF, exporting, cooldownRemaining } = usePdfExport({
    printRef,
    regionName: selectedGen.region
  });

  const pages = [];
  for (let i = 0; i < pokemon.length; i += CARDS_PER_PAGE) {
    pages.push(pokemon.slice(i, i + CARDS_PER_PAGE));
  }

  return (
    <MainLayout
      navbar={
        <Navbar 
          onDownload={downloadPDF} 
          isDownloading={exporting} 
          isDisabled={loading || !!error || pokemon.length === 0}
          cooldownRemaining={cooldownRemaining}
        />
      }
    >
      <RegionSelector 
        selectedGenId={selectedGenId}
        onSelect={setSelectedGenId}
      />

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
        <div ref={printRef}>
          <CardGrid pages={pages} generation={selectedGen} />
        </div>
      )}
    </MainLayout>
  );
}
