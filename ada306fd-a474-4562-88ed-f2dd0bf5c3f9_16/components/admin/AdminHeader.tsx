'use client';

import Link from 'next/link';

export default function AdminHeader() {
  return (
    <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/admin" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <i className="ri-settings-3-line text-white text-lg"></i>
            </div>
            <span className="font-['Pacifico'] text-xl text-white">Admin Panel</span>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link href="/" className="text-white hover:text-purple-300 transition-colors flex items-center whitespace-nowrap">
              <i className="ri-arrow-left-line mr-1"></i>
              Voltar ao Site
            </Link>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-white text-sm"></i>
              </div>
              <div className="text-white">
                <p className="text-sm font-medium">Administrador</p>
              </div>
            </div>
            <button className="text-red-400 hover:text-red-300 transition-colors whitespace-nowrap">
              <i className="ri-logout-box-line mr-1"></i>
              Sair
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}