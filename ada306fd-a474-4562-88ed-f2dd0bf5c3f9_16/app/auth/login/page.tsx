
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Verificar se é login administrativo
    if (formData.email === 'admin@admin.com' && formData.password === 'admin') {
      setTimeout(() => {
        setIsLoading(false);
        router.push('/admin');
      }, 1000);
      return;
    }
    
    // Login de usuário normal
    setTimeout(() => {
      setIsLoading(false);
      alert('Login realizado com sucesso!');
      router.push('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
              <i className="ri-tv-line text-white text-xl"></i>
            </div>
            <span className="font-['Pacifico'] text-2xl text-white">StreamTV</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Entrar na sua conta</h1>
          <p className="text-purple-200">Acesse todo o conteúdo exclusivo</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Senha
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="••••••••"
              />
            </div>

            {/* Dica para acesso admin */}
            <div className="bg-purple-600/20 border border-purple-500/30 rounded-lg p-3">
              <div className="flex items-center text-purple-200 text-sm">
                <i className="ri-information-line mr-2"></i>
                <span>
                  Para acessar o painel administrativo, use: admin@admin.com / admin
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
                <span className="ml-2 text-sm text-purple-200">Lembrar de mim</span>
              </label>
              <Link href="/auth/forgot-password" className="text-sm text-purple-300 hover:text-purple-200">
                Esqueceu a senha?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  {formData.email === 'admin@admin.com' ? 'Acessando painel...' : 'Entrando...'}
                </>
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-purple-200 text-sm">
              Não tem uma conta?{' '}
              <Link href="/auth/register" className="text-purple-300 hover:text-purple-200 font-medium">
                Criar conta gratuita
              </Link>
            </p>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-purple-900 text-purple-200">Ou continue com</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg py-3 px-4 text-white transition-colors flex items-center justify-center whitespace-nowrap">
                <i className="ri-google-fill mr-2"></i>
                Google
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg py-3 px-4 text-white transition-colors flex items-center justify-center whitespace-nowrap">
                <i className="ri-facebook-fill mr-2"></i>
                Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
