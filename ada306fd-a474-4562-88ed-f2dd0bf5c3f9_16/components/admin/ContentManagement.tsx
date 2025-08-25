
'use client';

import { useState } from 'react';

interface Content {
  id: string;
  title: string;
  category: 'novela' | 'filme' | 'serie';
  image: string;
  url: string;
  description: string;
  episodes?: string[];
  year: number;
  rating: number;
  duration?: string;
}

export default function ContentManagement() {
  const [contents, setContents] = useState<Content[]>([
    {
      id: '1',
      title: 'A Grande Família',
      category: 'novela',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20soap%20opera%20poster%20with%20family%20drama%20themes%20featuring%20elegant%20typography%20and%20warm%20colors%20representing%20Brazilian%20television%20entertainment&width=200&height=300&seq=14&orientation=portrait',
      url: 'https://example.com/a-grande-familia',
      description: 'Uma novela que retrata o cotidiano de uma família brasileira tradicional.',
      year: 2023,
      rating: 4.8,
      episodes: ['Episódio 1', 'Episódio 2', 'Episódio 3']
    },
    {
      id: '2',
      title: 'Cidade Maravilhosa',
      category: 'filme',
      image: 'https://readdy.ai/api/search-image?query=Brazilian%20movie%20poster%20with%20Rio%20de%20Janeiro%20cityscape%20and%20dramatic%20lighting%20showcasing%20urban%20story%20and%20contemporary%20cinema%20design&width=200&height=300&seq=15&orientation=portrait',
      url: 'https://example.com/cidade-maravilhosa',
      description: 'Drama passado na cidade do Rio de Janeiro.',
      year: 2023,
      rating: 4.2,
      duration: '2h 15min'
    },
    {
      id: '3',
      title: 'Mistérios do Brasil',
      category: 'serie',
      image: 'https://readdy.ai/api/search-image?query=Mystery%20television%20series%20poster%20with%20dark%20atmospheric%20design%20featuring%20Brazilian%20cultural%20elements%20and%20suspenseful%20typography&width=200&height=300&seq=16&orientation=portrait',
      url: 'https://example.com/misterios-do-brasil',
      description: 'Série investigativa sobre mistérios brasileiros.',
      year: 2023,
      rating: 4.6,
      episodes: ['Temporada 1 Ep 1', 'Temporada 1 Ep 2']
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState<'all' | 'novela' | 'filme' | 'serie'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingContent, setEditingContent] = useState<Content | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'filme' as 'novela' | 'filme' | 'serie',
    imagePrompt: '',
    url: '',
    description: '',
    year: new Date().getFullYear(),
    rating: 5,
    duration: '',
    episodeLinks: ''
  });

  const categoryLabels = {
    all: 'Todos',
    novela: 'Novelas',
    filme: 'Filmes',
    serie: 'Séries'
  };

  const filteredContents = selectedCategory === 'all' 
    ? contents 
    : contents.filter(content => content.category === selectedCategory);

  const handleAddContent = () => {
    if (formData.title && formData.url && formData.imagePrompt) {
      const episodes = formData.episodeLinks
        ? formData.episodeLinks.split('\n').filter(link => link.trim()).map((_, index) => `Episódio ${index + 1}`)
        : undefined;

      const newContent: Content = {
        id: Date.now().toString(),
        title: formData.title,
        category: formData.category,
        image: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28formData.imagePrompt%29%7D&width=200&height=300&seq=${Date.now()}&orientation=portrait`,
        url: formData.url,
        description: formData.description,
        year: formData.year,
        rating: formData.rating,
        duration: formData.duration || undefined,
        episodes: episodes
      };

      setContents([...contents, newContent]);
      resetForm();
      setShowAddModal(false);
    }
  };

  const handleEditContent = (content: Content) => {
    setEditingContent(content);
    setFormData({
      title: content.title,
      category: content.category,
      imagePrompt: '',
      url: content.url,
      description: content.description,
      year: content.year,
      rating: content.rating,
      duration: content.duration || '',
      episodeLinks: content.episodes?.join('\n') || ''
    });
    setShowAddModal(true);
  };

  const handleUpdateContent = () => {
    if (editingContent && formData.title && formData.url) {
      const episodes = formData.episodeLinks
        ? formData.episodeLinks.split('\n').filter(link => link.trim()).map((_, index) => `Episódio ${index + 1}`)
        : undefined;

      setContents(contents.map(content => 
        content.id === editingContent.id 
          ? {
              ...content,
              title: formData.title,
              category: formData.category,
              url: formData.url,
              description: formData.description,
              year: formData.year,
              rating: formData.rating,
              duration: formData.duration || undefined,
              episodes: episodes,
              image: formData.imagePrompt 
                ? `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28formData.imagePrompt%29%7D&width=200&height=300&seq=${Date.now()}&orientation=portrait`
                : content.image
            }
          : content
      ));
      
      setEditingContent(null);
      resetForm();
      setShowAddModal(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'filme',
      imagePrompt: '',
      url: '',
      description: '',
      year: new Date().getFullYear(),
      rating: 5,
      duration: '',
      episodeLinks: ''
    });
  };

  const deleteContent = (id: string) => {
    setContents(contents.filter(content => content.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Gerenciamento de Conteúdo</h2>
        <button
          onClick={() => {
            setEditingContent(null);
            resetForm();
            setShowAddModal(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>
          Adicionar Conteúdo
        </button>
      </div>

      {/* Filtros por categoria */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(categoryLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSelectedCategory(key as any)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
              selectedCategory === key
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-purple-200 hover:bg-white/20'
            }`}
          >
            {label} ({key === 'all' ? contents.length : contents.filter(c => c.category === key).length})
          </button>
        ))}
      </div>

      {/* Lista de conteúdos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredContents.map((content) => (
          <div key={content.id} className="bg-white/5 rounded-xl overflow-hidden border border-white/10 group">
            <div className="relative">
              <img
                src={content.image}
                alt={content.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-3 left-3 right-3 flex space-x-2">
                  <button
                    onClick={() => handleEditContent(content)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg transition-colors text-sm whitespace-nowrap"
                  >
                    <i className="ri-edit-line mr-1"></i>
                    Editar
                  </button>
                  <button
                    onClick={() => deleteContent(content.id)}
                    className="w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
              
              <div className="absolute top-3 left-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  content.category === 'filme' ? 'bg-blue-600 text-white' :
                  content.category === 'novela' ? 'bg-pink-600 text-white' :
                  'bg-green-600 text-white'
                }`}>
                  {content.category === 'filme' ? 'Filme' :
                   content.category === 'novela' ? 'Novela' : 'Série'}
                </span>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-white font-medium mb-2 line-clamp-1">{content.title}</h3>
              <p className="text-gray-300 text-sm mb-3 line-clamp-2">{content.description}</p>
              
              <div className="flex items-center justify-between text-xs text-purple-300 mb-2">
                <span>{content.year}</span>
                <div className="flex items-center">
                  <i className="ri-star-fill text-yellow-400 mr-1"></i>
                  {content.rating}
                </div>
              </div>
              
              {content.duration && (
                <div className="text-xs text-gray-400 mb-2">
                  <i className="ri-time-line mr-1"></i>
                  {content.duration}
                </div>
              )}
              
              {content.episodes && (
                <div className="text-xs text-gray-400">
                  <i className="ri-play-list-line mr-1"></i>
                  {content.episodes.length} episódios
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredContents.length === 0 && (
        <div className="text-center py-12 text-purple-300">
          <i className="ri-movie-line text-4xl mb-4 block"></i>
          <p>Nenhum conteúdo encontrado para esta categoria</p>
        </div>
      )}

      {/* Modal para adicionar/editar conteúdo */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-purple-900 rounded-2xl p-6 w-full max-w-2xl border border-white/20 my-8">
            <h3 className="text-xl font-bold text-white mb-6">
              {editingContent ? 'Editar Conteúdo' : 'Adicionar Novo Conteúdo'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Título</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  placeholder="Ex: O Grande Filme"
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Categoria</label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value as any})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white pr-8 appearance-none"
                  >
                    <option value="filme">Filme</option>
                    <option value="novela">Novela</option>
                    <option value="serie">Série</option>
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Descrição da Imagem</label>
                <textarea
                  value={formData.imagePrompt}
                  onChange={(e) => setFormData({...formData, imagePrompt: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 resize-none"
                  placeholder="Descreva como deve ser o poster (ex: poster de filme dramático brasileiro com cores quentes e design cinematográfico)"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">URL do Conteúdo</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({...formData, url: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  placeholder="https://exemplo.com/video.mp4 ou link do OneDrive"
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Descrição</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 resize-none"
                  placeholder="Sinopse do conteúdo"
                  rows={3}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Ano</label>
                <input
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  min="1900"
                  max="2030"
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Avaliação</label>
                <input
                  type="number"
                  value={formData.rating}
                  onChange={(e) => setFormData({...formData, rating: parseFloat(e.target.value)})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  min="0"
                  max="5"
                  step="0.1"
                />
              </div>
              
              {formData.category === 'filme' && (
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Duração</label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                    placeholder="Ex: 2h 30min"
                  />
                </div>
              )}
            </div>

            {(formData.category === 'novela' || formData.category === 'serie') && (
              <div className="mb-6">
                <label className="text-white text-sm font-medium block mb-2">
                  Links dos Episódios (um por linha)
                </label>
                <textarea
                  value={formData.episodeLinks}
                  onChange={(e) => setFormData({...formData, episodeLinks: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 resize-none"
                  placeholder={`https://exemplo.com/episodio1.mp4\nhttps://exemplo.com/episodio2.mp4\nhttps://exemplo.com/episodio3.mp4`}
                  rows={6}
                />
                <p className="text-purple-300 text-xs mt-2">
                  O sistema gerará automaticamente os números dos episódios baseado na quantidade de links
                </p>
              </div>
            )}
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Cancelar
              </button>
              <button
                onClick={editingContent ? handleUpdateContent : handleAddContent}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                {editingContent ? 'Atualizar' : 'Adicionar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
