'use client';

import { useState } from 'react';

interface Content {
  id: string;
  title: string;
  type: 'novela' | 'filme' | 'serie';
  image: string;
  description?: string;
  rating: number;
  year?: number;
  episodes?: number;
  duration?: number;
  watchTime?: number;
  progress?: number;
  episode?: string;
}

interface ContentCarouselProps {
  content: Content[];
  showProgress?: boolean;
}

export default function ContentCarousel({ content, showProgress = false }: ContentCarouselProps) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'novela': return 'ri-heart-line';
      case 'filme': return 'ri-movie-line';
      case 'serie': return 'ri-tv-line';
      default: return 'ri-play-circle-line';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'novela': return 'bg-pink-600';
      case 'filme': return 'bg-blue-600';
      case 'serie': return 'bg-green-600';
      default: return 'bg-purple-600';
    }
  };

  return (
    <div className="relative">
      <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {content.map((item) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-72 bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-96 object-cover"
              />
              
              {/* Progress Bar */}
              {showProgress && item.progress && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
                  <div 
                    className="h-full bg-red-600 transition-all duration-300"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              )}
              
              {/* Overlay Controls */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <i className="ri-play-fill text-black text-2xl ml-1"></i>
                </button>
              </div>
              
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(item.id)}
                className="absolute top-3 right-3 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
              >
                <i className={`${favorites.includes(item.id) ? 'ri-heart-fill text-red-500' : 'ri-heart-line text-white'} text-lg`}></i>
              </button>
              
              {/* Type Badge */}
              <div className={`absolute top-3 left-3 ${getTypeColor(item.type)} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center`}>
                <i className={`${getTypeIcon(item.type)} mr-1`}></i>
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              </div>
              
              {/* Rating */}
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-sm flex items-center">
                <i className="ri-star-fill text-yellow-400 mr-1"></i>
                {item.rating}
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="text-white font-bold text-lg mb-2 line-clamp-1">{item.title}</h3>
              
              {showProgress && item.episode && (
                <p className="text-purple-300 text-sm mb-2">{item.episode} • {item.progress}% assistido</p>
              )}
              
              <div className="flex items-center text-sm text-gray-300 mb-3">
                {item.year && <span>{item.year}</span>}
                {item.episodes && (
                  <>
                    <span className="mx-2">•</span>
                    <span>{item.episodes} episódios</span>
                  </>
                )}
                {item.duration && (
                  <>
                    <span className="mx-2">•</span>
                    <span>{item.duration} min</span>
                  </>
                )}
              </div>
              
              {item.description && (
                <p className="text-gray-400 text-sm line-clamp-2 mb-4">{item.description}</p>
              )}
              
              <div className="flex space-x-2">
                <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium transition-colors flex items-center justify-center">
                  <i className="ri-play-fill mr-2"></i>
                  {showProgress && item.watchTime ? 'Continuar' : 'Assistir'}
                </button>
                <button className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center justify-center">
                  <i className="ri-add-line"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}