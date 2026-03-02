import React from 'react';
import { classNames } from '../../utils/helpers';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'disabled';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className,
  disabled,
  ...props 
}) => {
  const baseStyles = "flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] font-bold transition-all text-xs uppercase tracking-wider";
  
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95 shadow-sm",
    secondary: "bg-white text-indigo-600 hover:bg-slate-50 border border-slate-200 shadow-sm",
    disabled: "bg-slate-300 text-slate-500 cursor-not-allowed",
  };

  const currentVariant = disabled || isLoading ? variants.disabled : variants[variant];

  return (
    <button 
      className={classNames(baseStyles, currentVariant, className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {children}
    </button>
  );
};
