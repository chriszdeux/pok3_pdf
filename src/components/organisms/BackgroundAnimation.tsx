'use client';

import React, { useEffect, useState } from 'react';
import { PokemonData } from '../../services/pokeApi';

interface BackgroundAnimationProps {
  pokemons: PokemonData[];
}

interface AnimatedSprite {
  id: number;
  img: string;
  style: React.CSSProperties;
}

export const BackgroundAnimation: React.FC<BackgroundAnimationProps> = ({ pokemons }) => {
  const [animatedSprites, setAnimatedSprites] = useState<AnimatedSprite[]>([]);

  useEffect(() => {
    let mounted = true;
    if (!pokemons || pokemons.length === 0) return;

    // Pick 5 random pokemons from the current loaded list
    const picks = [...pokemons].sort(() => 0.5 - Math.random()).slice(0, 5);
    
    // Assign random initial positions and animation durations
    const sprites = picks.map((p) => ({
      id: p.id,
      img: p.sprites.front_default,
      style: {
        left: `${Math.random() * 80 + 10}vw`,
        top: `${Math.random() * 80 + 10}vh`,
        animationDuration: `${Math.random() * 8 + 10}s`,
        animationDelay: `${Math.random() * 5}s`,
        zIndex: 0,
      } as React.CSSProperties,
    }));

    if (mounted) {
      setTimeout(() => setAnimatedSprites(sprites), 0);
    }
    return () => { mounted = false; };
  }, [pokemons]);

  if (animatedSprites.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20 dark:opacity-10 mix-blend-multiply dark:mix-blend-screen no-print">
      <style>{`
        @keyframes floatRandom {
          0% { transform: translate(0, 0) rotate(0deg) scale(1); }
          33% { transform: translate(30px, -50px) rotate(10deg) scale(1.1); }
          66% { transform: translate(-20px, 20px) rotate(-5deg) scale(0.9); }
          100% { transform: translate(0, 0) rotate(0deg) scale(1); }
        }
        .float-anim {
          animation: floatRandom infinite ease-in-out;
        }
      `}</style>

      {animatedSprites.map((sprite) => (
        <img
          key={sprite.id}
          src={sprite.img}
          alt={`bg-anim-${sprite.id}`}
          className="absolute w-24 h-24 object-contain filter drop-shadow-md float-anim"
          style={sprite.style}
        />
      ))}
    </div>
  );
};
