'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import ContentCarousel from '../../components/ContentCarousel';
import Footer from '../../components/Footer';

export default function TelaBrasilPlayPage() {
  const [user] = useState({ plan: 'premium' }); // Simulação de usuário logado

  const featuredContent = [
    {
      id: '1',
      title: 'O Outro Lado do Paraíso',
      type: 'novela',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20soap%20opera%20dramatic%20scene%20with%20elegant%20actors%20in%20luxurious%20setting%20representing%20paradise%20and%20romance%20themes%20with%20cinematic%20lighting&width=400&height=600&seq=10&orientation=portrait',
      description: 'Uma trama envolvente sobre amor, ambição e segredos familiares que atravessam gerações.',
      rating: 4.8,
      year: 2024,
      episodes: 180,
      watchTime: 0
    },
    {
      id: '2',
      title: 'Cidade Invisível',
      type: 'serie',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20urban%20fantasy%20series%20with%20mystical%20creatures%20and%20modern%20city%20setting%20featuring%20supernatural%20elements%20and%20dramatic%20atmosphere&width=400&height=600&seq=11&orientation=portrait',
      description: 'Uma investigação policial que revela criaturas do folclore brasileiro vivendo entre nós.',
      rating: 4.6,
      year: 2023,
      episodes: 16,
      watchTime: 45
    },
    {
      id: '3',
      title: 'Tropa de Elite 3',
      type: 'filme',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20action%20movie%20poster%20with%20intense%20police%20operation%20theme%20featuring%20tactical%20equipment%20and%20urban%20warfare%20elements%20in%20dramatic%20composition&width=400&height=600&seq=12&orientation=portrait',
      description: 'O Capitão Nascimento enfrenta sua missão mais perigosa contra o crime organizado.',
      rating: 4.9,
      year: 2024,
      duration: 128,
      watchTime: 0
    }
  ];

  const novelas = [
    {
      id: '4',
      title: 'Terra e Paixão',
      type: 'novela',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20rural%20soap%20opera%20with%20countryside%20landscape%20and%20passionate%20romance%20themes%20featuring%20traditional%20farm%20settings%20and%20dramatic%20characters&width=300&height=450&seq=13&orientation=portrait',
      description: 'Drama rural com histórias de amor e conflitos familiares.',
      rating: 4.7,
      year: 2024,
      episodes: 200,
      watchTime: 0
    },
    {
      id: '5',
      title: 'Vai na Fé',
      type: 'novela',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20contemporary%20soap%20opera%20with%20urban%20setting%20and%20faith%20themes%20featuring%20diverse%20characters%20and%20modern%20Brazilian%20society%20elements&width=300&height=450&seq=14&orientation=portrait',
      description: 'Uma história sobre fé, determinação e conquistas.',
      rating: 4.5,
      year: 2024,
      episodes: 150,
      watchTime: 30
    }
  ];

  const filmes = [
    {
      id: '6',
      title: 'Bacurau',
      type: 'filme',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20independent%20cinema%20poster%20with%20surreal%20northeastern%20landscape%20and%20mysterious%20atmosphere%20featuring%20small%20town%20setting%20and%20artistic%20composition&width=300&height=450&seq=15&orientation=portrait',
      description: 'Um thriller surrealista no sertão nordestino.',
      rating: 4.8,
      year: 2023,
      duration: 132,
      watchTime: 0
    },
    {
      id: '7',
      title: 'Polícia Federal',
      type: 'filme',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20crime%20thriller%20movie%20poster%20with%20federal%20police%20investigation%20theme%20featuring%20government%20corruption%20and%20action%20elements&width=300&height=450&seq=16&orientation=portrait',
      description: 'Baseado em operações reais da Polícia Federal.',
      rating: 4.6,
      year: 2024,
      duration: 145,
      watchTime: 0
    }
  ];

  const series = [
    {
      id: '8',
      title: 'Impuros',
      type: 'serie',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20crime%20series%20with%20dark%20urban%20atmosphere%20and%20drug%20trafficking%20theme%20featuring%20intense%20police%20investigation%20and%20gritty%20street%20scenes&width=300&height=450&seq=17&orientation=portrait',
      description: 'A luta contra o narcotráfico nas ruas do Rio.',
      rating: 4.7,
      year: 2024,
      episodes: 12,
      watchTime: 0
    },
    {
      id: '9',
      title: 'Fim do Mundo',
      type: 'serie',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20post-apocalyptic%20series%20with%20survivors%20in%20devastated%20landscape%20featuring%20science%20fiction%20elements%20and%20dramatic%20survival%20themes&width=300&height=450&seq=18&orientation=portrait',
      description: 'Sobreviventes enfrentam um mundo pós-apocalíptico.',
      rating: 4.4,
      year: 2024,
      episodes: 10,
      watchTime: 0
    }
  ];

  const continueWatching = [
    {
      id: '2',
      title: 'Cidade Invisível',
      type: 'serie',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20urban%20fantasy%20series%20with%20mystical%20creatures%20and%20modern%20city%20setting%20featuring%20supernatural%20elements%20and%20dramatic%20atmosphere&width=300&height=450&seq=19&orientation=portrait',
      progress: 65,
      episode: 'T1:E4',
      watchTime: 45
    },
    {
      id: '5',
      title: 'Vai na Fé',
      type: 'novela',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20contemporary%20soap%20opera%20with%20urban%20setting%20and%20faith%20themes%20featuring%20diverse%20characters%20and%20modern%20Brazilian%20society%20elements&width=300&height=450&seq=20&orientation=portrait',
      progress: 20,
      episode: 'Cap. 45',
      watchTime: 30
    }
  ];

  if (user.plan !== 'premium') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-2xl mx-auto">
            <i className="ri-lock-line text-6xl text-purple-300 mb-6"></i>
            <h1 className="text-3xl font-bold text-white mb-4">Acesso Premium Necessário</h1>
            <p className="text-purple-200 mb-8">
              Para acessar filmes, séries e novelas, você precisa do plano premium.
            </p>
            <a href="/plans" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-medium transition-colors">
              Ver Planos
            </a>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://readdy.ai/api/search-image?query=Brazilian%20entertainment%20platform%20hero%20background%20with%20cinematic%20movie%20theater%20atmosphere%20featuring%20film%20reels%20and%20dramatic%20lighting%20in%20modern%20streaming%20service%20style&width=1920&height=1080&seq=21&orientation=landscape')`
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          </div>
          
          <div className="relative container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Tela Brasil Play
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                O melhor do entretenimento brasileiro em um só lugar. 
                Filmes, séries e novelas exclusivas para você.
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-black px-8 py-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center">
                  <i className="ri-play-fill mr-2"></i>
                  Assistir Agora
                </button>
                <button className="bg-white/20 text-white px-8 py-4 rounded-lg font-medium hover:bg-white/30 transition-colors backdrop-blur-sm">
                  <i className="ri-information-line mr-2"></i>
                  Mais Info
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Continue Watching */}
        {continueWatching.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-white mb-8">Continue Assistindo</h2>
              <ContentCarousel content={continueWatching} showProgress={true} />
            </div>
          </section>
        )}

        {/* Featured Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-8">Em Destaque</h2>
            <ContentCarousel content={featuredContent} />
          </div>
        </section>

        {/* Novelas */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-8">Novelas</h2>
            <ContentCarousel content={novelas} />
          </div>
        </section>

        {/* Filmes */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-8">Filmes</h2>
            <ContentCarousel content={filmes} />
          </div>
        </section>

        {/* Séries */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-8">Séries</h2>
            <ContentCarousel content={series} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}