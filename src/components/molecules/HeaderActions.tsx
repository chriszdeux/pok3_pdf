import React from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from 'next-themes';
import { Moon, Sun, LogIn, LogOut, User } from 'lucide-react';
import { Button } from '../atoms/Button';

interface HeaderActionsProps {
  onOpenAuth: () => void;
}

export const HeaderActions: React.FC<HeaderActionsProps> = ({ onOpenAuth }) => {
  const { data: session, status } = useSession();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        title="Toggle Theme"
      >
        {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
      </button>

      {status === 'loading' ? (
        <div className="w-8 h-8 rounded-full bg-slate-200 animate-pulse" />
      ) : session ? (
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-bold">{session.user?.name}</span>
            <span className="text-[10px] text-slate-500">@{session.user?.email?.split('@')[0]}</span>
          </div>
          <Button variant="secondary" onClick={() => signOut()} className="px-3 py-1.5 h-8">
            <LogOut size={14} />
            <span className="hidden sm:inline">Salir</span>
          </Button>
        </div>
      ) : (
        <Button variant="primary" onClick={onOpenAuth} className="px-3 py-1.5 h-8">
          <LogIn size={14} />
          <span className="hidden sm:inline">Entrar</span>
        </Button>
      )}
    </div>
  );
};
