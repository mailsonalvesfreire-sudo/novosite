
'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import VideoPlayer from '../components/VideoPlayer';
import ChannelList from '../components/ChannelList';
import ScheduleGrid from '../components/ScheduleGrid';
import Footer from '../components/Footer';

const defaultChannels = [
  {
    id: '1',
    name: 'Tela Brasil TV',
    url: 'https://example.com/telabrasilv.m3u8',
    logo: 'https://readdy.ai/api/search-image?query=Brazilian%20television%20channel%20logo%20with%20elegant%20design%20featuring%20modern%20typography%20and%20vibrant%20colors%20representing%20Brazilian%20culture%20and%20entertainment&width=200&height=200&seq=1&orientation=squarish',
    isActive: true
  },
  {
    id: '2', 
    name: 'Reviva TV',
    url: 'https://example.com/revivatv.m3u8',
    logo: 'https://readdy.ai/api/search-image?query=Television%20channel%20logo%20with%20retro%20vintage%20design%20elements%20featuring%20classic%20entertainment%20themes%20and%20nostalgic%20colors&width=200&height=200&seq=2&orientation=squarish',
    isActive: true
  },
  {
    id: '3',
    name: 'Multimix',
    url: 'https://example.com/multimix.m3u8', 
    logo: 'https://readdy.ai/api/search-image?query=Modern%20television%20channel%20logo%20with%20dynamic%20colorful%20design%20representing%20variety%20entertainment%20and%20multimedia%20content&width=200&height=200&seq=3&orientation=squarish',
    isActive: true
  },
  {
    id: '4',
    name: 'Televiva',
    url: 'https://example.com/televiva.m3u8',
    logo: 'https://readdy.ai/api/search-image?query=Contemporary%20television%20channel%20logo%20with%20vibrant%20energetic%20design%20featuring%20live%20entertainment%20and%20dynamic%20broadcasting%20elements&width=200&height=200&seq=4&orientation=squarish',
    isActive: true
  }
];

export default function Home() {
  const [selectedChannel, setSelectedChannel] = useState(defaultChannels[0]);
  const [channels, setChannels] = useState(defaultChannels);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <VideoPlayer channel={selectedChannel} />
          </div>
          
          <div className="lg:col-span-1">
            <ChannelList 
              channels={channels}
              selectedChannel={selectedChannel}
              onChannelSelect={setSelectedChannel}
            />
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="mt-16">
          <ScheduleGrid />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center mb-4">
              <i className="ri-live-line text-3xl text-purple-300 mr-3"></i>
              <h3 className="text-xl font-bold text-white">TV ao Vivo</h3>
            </div>
            <p className="text-purple-100">Assista seus canais favoritos em tempo real com qualidade HD.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center mb-4">
              <i className="ri-film-line text-3xl text-purple-300 mr-3"></i>
              <h3 className="text-xl font-bold text-white">Filmes & Séries</h3>
            </div>
            <p className="text-purple-100">Catálogo completo com os melhores conteúdos de entretenimento.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center mb-4">
              <i className="ri-heart-line text-3xl text-purple-300 mr-3"></i>
              <h3 className="text-xl font-bold text-white">Novelas</h3>
            </div>
            <p className="text-purple-100">Acompanhe suas novelas preferidas a qualquer hora.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center mb-4">
              <i className="ri-play-circle-line text-3xl text-purple-300 mr-3"></i>
              <h3 className="text-xl font-bold text-white">Tela Brasil Play</h3>
            </div>
            <p className="text-purple-100 mb-4">Acesse nossa plataforma premium com conteúdo exclusivo.</p>
            <a 
              href="/telabrasilplay"
              className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
            >
              <i className="ri-play-fill mr-2"></i>
              Acessar Plataforma
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
