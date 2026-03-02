import React from 'react';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'subtitle' | 'body' | 'caption';

interface TypographyProps {
  variant?: TypographyVariant;
  children: React.ReactNode;
  className?: string;
}

export const Typography: React.FC<TypographyProps> = ({ variant = 'body', children, className = '' }) => {
  const styles = {
    h1: 'text-xl font-black tracking-tight leading-none',
    h2: 'text-3xl font-black mb-4 tracking-tight',
    h3: 'text-lg font-black text-slate-800 uppercase tracking-tight text-center leading-none truncate',
    subtitle: 'font-bold text-slate-400 uppercase tracking-widest text-[10px]',
    body: 'text-base',
    caption: 'text-[7px] font-black text-slate-400 uppercase tracking-[0.2em]',
  };

  const Component = variant.startsWith('h') ? variant : (variant === 'caption' || variant === 'subtitle') ? 'span' : 'p';

  return React.createElement(
    Component as any, 
    { className: `${styles[variant]} ${className}` }, 
    children
  );
};
