'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    plan: 'basic'
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem');
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      alert('Conta criada com sucesso!');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
              <i className="ri-tv-line text-white text-xl"></i>
            </div>
            <span className="font-['Pacifico'] text-2xl text-white">StreamTV</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Criar sua conta</h1>
          <p className="text-purple-200">Comece sua jornada no streaming</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Seu nome completo"
              />
            </div>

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

            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Confirmar Senha
              </label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Plano de Assinatura
              </label>
              <div className="space-y-3">
                <label className="flex items-center p-3 bg-white/5 rounded-lg border border-white/10 cursor-pointer hover:bg-white/10">
                  <input
                    type="radio"
                    name="plan"
                    value="basic"
                    checked={formData.plan === 'basic'}
                    onChange={(e) => setFormData({...formData, plan: e.target.value})}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <div className="ml-3 flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">Plano Básico</span>
                      <span className="text-blue-400 font-bold">R$ 19,90/mês</span>
                    </div>
                    <p className="text-gray-400 text-sm">Acesso a todos os canais de TV</p>
                  </div>
                </label>
                
                <label className="flex items-center p-3 bg-white/5 rounded-lg border border-white/10 cursor-pointer hover:bg-white/10">
                  <input
                    type="radio"
                    name="plan"
                    value="premium"
                    checked={formData.plan === 'premium'}
                    onChange={(e) => setFormData({...formData, plan: e.target.value})}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <div className="ml-3 flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">Plano Premium</span>
                      <span className="text-purple-400 font-bold">R$ 39,90/mês</span>
                    </div>
                    <p className="text-gray-400 text-sm">TV + Filmes + Séries + Novelas</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex items-start">
              <input type="checkbox" required className="mt-1 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
              <span className="ml-2 text-sm text-purple-200">
                Eu concordo com os{' '}
                <Link href="/terms" className="text-purple-300 hover:text-purple-200">Termos de Serviço</Link>
                {' '}e{' '}
                <Link href="/privacy" className="text-purple-300 hover:text-purple-200">Política de Privacidade</Link>
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Criando conta...
                </>
              ) : (
                'Criar Conta'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-purple-200 text-sm">
              Já tem uma conta?{' '}
              <Link href="/auth/login" className="text-purple-300 hover:text-purple-200 font-medium">
                Fazer login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}