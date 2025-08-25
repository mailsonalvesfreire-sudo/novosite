'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const categories = ['Todos', 'Ação', 'Drama', 'Comédia', 'Romance', 'Thriller', 'Ficção Científica'];

const movies = [
  {
    id: 1,
    title: 'A Grande Aventura',
    category: 'Ação',
    year: 2024,
    duration: '2h 15m',
    rating: 8.5,
    poster: 'https://readdy.ai/api/search-image?query=Movie%20poster%20for%20action%20adventure%20film%20featuring%20dramatic%20lighting%20and%20heroic%20characters%20in%20cinematic%20style%20with%20modern%20design%20elements&width=300&height=450&seq=10&orientation=portrait',
    description: 'Uma aventura épica que leva você através de mundos inexplorados.'
  },
  {
    id: 2,
    title: 'Coração em Chamas',
    category: 'Romance',
    year: 2024,
    duration: '1h 58m',
    rating: 7.8,
    poster: 'https://readdy.ai/api/search-image?query=Romantic%20movie%20poster%20with%20elegant%20design%20featuring%20warm%20lighting%20and%20emotional%20atmosphere%20in%20cinematic%20style&width=300&height=450&seq=11&orientation=portrait',
    description: 'Uma história de amor que transcende todas as barreiras.'
  },
  {
    id: 3,
    title: 'O Mistério da Casa Antiga',
    category: 'Thriller',
    year: 2023,
    duration: '2h 5m',
    rating: 8.2,
    poster: 'https://readdy.ai/api/search-image?query=Thriller%20movie%20poster%20with%20dark%20mysterious%20atmosphere%20and%20suspenseful%20design%20elements%20in%20cinematic%20style&width=300&height=450&seq=12&orientation=portrait',
    description: 'Segredos ocultos que irão manter você na borda do assento.'
  },
  {
    id: 4,
    title: 'Viagem ao Futuro',
    category: 'Ficção Científica',
    year: 2024,
    duration: '2h 30m',
    rating: 9.1,
    poster: 'https://readdy.ai/api/search-image?query=Science%20fiction%20movie%20poster%20with%20futuristic%20design%20elements%20and%20advanced%20technology%20themes%20in%20cinematic%20style&width=300&height=450&seq=13&orientation=portrait',
    description: 'Uma jornada através do tempo que mudará sua perspectiva.'
  },
  {
    id: 5,
    title: 'Risadas Garantidas',
    category: 'Comédia',
    year: 2024,
    duration: '1h 42m',
    rating: 7.5,
    poster: 'https://readdy.ai/api/search-image?query=Comedy%20movie%20poster%20with%20bright%20colorful%20design%20and%20humorous%20elements%20in%20fun%20entertaining%20cinematic%20style&width=300&height=450&seq=14&orientation=portrait',
    description: 'A comédia mais hilária do ano que vai fazer você chorar de rir.'
  },
  {
    id: 6,
    title: 'Reflexões da Vida',
    category: 'Drama',
    year: 2023,
    duration: '2h 12m',
    rating: 8.7,
    poster: 'https://readdy.ai/api/search-image?query=Drama%20movie%20poster%20with%20emotional%20depth%20and%20artistic%20composition%20featuring%20thoughtful%20characters%20in%20cinematic%20style&width=300&height=450&seq=15&orientation=portrait',
    description: 'Uma reflexão profunda sobre os desafios da existência humana.'
  }
];

export default function MoviesPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMovies = movies.filter(movie => {
    const matchesCategory = selectedCategory === 'Todos' || movie.category === selectedCategory;
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Catálogo de Filmes</h1>
          <p className="text-purple-200 text-lg">Descubra os melhores filmes em alta qualidade</p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Buscar filmes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white placeholder-gray-400"
            />
            <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {filteredMovies.map((movie) => (
            <div key={movie.id} className="group cursor-pointer" data-product-shop>
              <div className="relative overflow-hidden rounded-lg mb-3">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center">
                      <i className="ri-play-fill text-white text-2xl"></i>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-medium">
                  {movie.year}
                </div>
                
                <div className="absolute top-2 right-2 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold flex items-center">
                  <i className="ri-star-fill mr-1"></i>
                  {movie.rating}
                </div>
              </div>
              
              <div className="space-y-1">
                <h3 className="text-white font-medium text-sm leading-tight">{movie.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{movie.category}</span>
                  <span>{movie.duration}</span>
                </div>
                <p className="text-gray-400 text-xs line-clamp-2">{movie.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-16">
            <i className="ri-film-line text-6xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-bold text-white mb-2">Nenhum filme encontrado</h3>
            <p className="text-gray-400">Tente ajustar seus filtros ou termos de busca.</p>
          </div>
        )}

        <div className="mt-16 bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Não encontrou o que procura?</h2>
            <p className="text-purple-200 mb-6">
              Nosso catálogo está sempre crescendo. Sugira novos filmes para nossa equipe!
            </p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
              Sugerir Filme
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}