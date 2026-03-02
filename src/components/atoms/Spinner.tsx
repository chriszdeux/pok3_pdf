import React from 'react';
import { Loader2 } from 'lucide-react';
import { classNames } from '../../utils/helpers';

interface SpinnerProps {
  size?: number;
  className?: string;
  color?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 16, className, color = 'text-white' }) => {
  return (
    <Loader2 
      size={size} 
      className={classNames('animate-spin', color, className)} 
    />
  );
};
