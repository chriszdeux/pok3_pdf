import React from 'react';
import { Dog, Download } from 'lucide-react';
import { Button } from '../atoms/Button';
import { Spinner } from '../atoms/Spinner';
import { HeaderActions } from '../molecules/HeaderActions';

interface NavbarProps {
  onDownload: () => void;
  isDownloading: boolean;
  isDisabled: boolean;
  cooldownRemaining?: number;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onDownload, isDownloading, isDisabled, cooldownRemaining = 0, onOpenAuth }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-600 rounded-[8px] flex items-center justify-center shadow-md">
              <Dog className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-black tracking-tight leading-none text-slate-900 dark:text-white">POK3 PDF TCG</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <HeaderActions onOpenAuth={onOpenAuth} />
            <Button 
              onClick={onDownload} 
              disabled={isDisabled || isDownloading || cooldownRemaining > 0}
              isLoading={isDownloading}
              className="px-3 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-xs"
            >
              {isDownloading ? (
                <>
                  <Spinner size={16} />
                  <span className="hidden sm:inline">Generando...</span>
                </>
              ) : cooldownRemaining > 0 ? (
                <span><span className="hidden sm:inline">Espera </span>{cooldownRemaining}s</span>
              ) : (
                <>
                  <Download size={16} />
                  <span className="hidden sm:inline">Descargar PDF</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
