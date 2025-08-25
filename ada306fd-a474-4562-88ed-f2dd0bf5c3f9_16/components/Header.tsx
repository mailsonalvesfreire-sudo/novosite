
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
              <i className="ri-tv-line text-white text-lg"></i>
            </div>
            <span className="font-['Pacifico'] text-xl text-white">StreamTV</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/telabrasilplay" className="text-white hover:text-purple-300 transition-colors whitespace-nowrap">
              Tela Brasil Play
            </Link>
            <Link href="/plans" className="text-white hover:text-purple-300 transition-colors whitespace-nowrap">
              Planos
            </Link>
            <Link href="/auth/login" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap">
              Entrar
            </Link>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:text-purple-300 w-6 h-6 flex items-center justify-center"
          >
            <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`}></i>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col space-y-3">
              <Link href="/telabrasilplay" className="text-white hover:text-purple-300 transition-colors">
                Tela Brasil Play
              </Link>
              <Link href="/plans" className="text-white hover:text-purple-300 transition-colors">
                Planos
              </Link>
              <Link href="/auth/login" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors text-center">
                Entrar
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}