import React from 'react';
import { Dog, Download } from 'lucide-react';
import { Button } from '../atoms/Button';
import { Spinner } from '../atoms/Spinner';

interface NavbarProps {
  onDownload: () => void;
  isDownloading: boolean;
  isDisabled: boolean;
  cooldownRemaining?: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onDownload, isDownloading, isDisabled, cooldownRemaining = 0 }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-[8px] flex items-center justify-center shadow-md">
              <Dog className="text-white" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight leading-none text-slate-900">POK3 PDF</span>
            </div>
          </div>
          
          <Button 
            onClick={onDownload} 
            disabled={isDisabled || isDownloading || cooldownRemaining > 0}
            isLoading={isDownloading}
          >
            {isDownloading ? (
              <>
                <Spinner size={16} />
                <span>Generando...</span>
              </>
            ) : cooldownRemaining > 0 ? (
              <span>Espera {cooldownRemaining}s</span>
            ) : (
              <>
                <Download size={16} />
                <span>Descargar PDF</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </nav>
  );
};
