import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { Button } from '../atoms/Button';
import { Typography } from '../atoms/Typography';
import { Dog } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', username: '', email: '', password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isRegister) {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        await signIn('credentials', { email: formData.email, password: formData.password, redirect: false });
        onClose();
      } else {
        alert('Error al registrarse. Puede que el correo ya exista.');
      }
    } else {
      const res = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false
      });
      if (res?.error) {
        alert('Credenciales inválidas');
      } else {
        onClose();
      }
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
          ✕
        </button>
        
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md mb-3">
            <Dog className="text-white" size={28} />
          </div>
          <Typography variant="h2" className="text-2xl mb-1">{isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}</Typography>
          <Typography variant="body" className="text-sm text-center">
            {isRegister ? 'Únete para guardar métricas y exportaciones.' : 'Regresa para descargar tus cartas.'}
          </Typography>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <>
              <input
                required type="text" placeholder="Nombre completo"
                className="w-full border border-slate-300 dark:border-slate-700 bg-transparent rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                required type="text" placeholder="Usuario"
                className="w-full border border-slate-300 dark:border-slate-700 bg-transparent rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })}
              />
            </>
          )}
          <input
            required type="email" placeholder="Correo electrónico"
            className="w-full border border-slate-300 dark:border-slate-700 bg-transparent rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            required type="password" placeholder="Contraseña"
            className="w-full border border-slate-300 dark:border-slate-700 bg-transparent rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })}
          />

          <Button type="submit" isLoading={loading} className="w-full mt-2 py-3">
            {isRegister ? 'Registrarse' : 'Entrar'}
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-center gap-2">
          <hr className="w-full border-slate-200 dark:border-slate-800" />
          <span className="text-xs text-slate-400 font-bold px-2">O</span>
          <hr className="w-full border-slate-200 dark:border-slate-800" />
        </div>

        <Button 
          variant="secondary" 
          onClick={() => signIn('google', { redirect: false })}
          className="w-full mt-4 py-3 flex items-center justify-center gap-2 dark:bg-slate-800 dark:text-white dark:border-slate-700 dark:hover:bg-slate-700"
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
          Continuar con Google
        </Button>

        <p className="text-center text-xs mt-6 text-slate-500">
          {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}
          <button type="button" onClick={() => setIsRegister(!isRegister)} className="font-bold text-indigo-600 ml-1 hover:underline">
            {isRegister ? 'Inicia sesión' : 'Regístrate aquí'}
          </button>
        </p>
      </div>
    </div>
  );
};
