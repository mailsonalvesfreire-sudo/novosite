
'use client';

import { useState } from 'react';

interface Channel {
  id: string;
  name: string;
  url: string;
  logo: string;
  isActive: boolean;
  viewers: number;
  category: string;
}

export default function ChannelManagement() {
  const [channels, setChannels] = useState<Channel[]>([
    {
      id: '1',
      name: 'Tela Brasil TV',
      url: 'https://example.com/telabrasilv.m3u8',
      logo: 'https://readdy.ai/api/search-image?query=Brazilian%20television%20channel%20logo%20with%20elegant%20design%20featuring%20modern%20typography%20and%20vibrant%20colors%20representing%20Brazilian%20culture%20and%20entertainment&width=80&height=80&seq=5&orientation=squarish',
      isActive: true,
      viewers: 1543,
      category: 'Entretenimento'
    },
    {
      id: '2', 
      name: 'Reviva TV',
      url: 'https://example.com/revivatv.m3u8',
      logo: 'https://readdy.ai/api/search-image?query=Television%20channel%20logo%20with%20retro%20vintage%20design%20elements%20featuring%20classic%20entertainment%20themes%20and%20nostalgic%20colors&width=80&height=80&seq=6&orientation=squarish',
      isActive: true,
      viewers: 892,
      category: 'Clássicos'
    },
    {
      id: '3',
      name: 'Multimix',
      url: 'https://example.com/multimix.m3u8',
      logo: 'https://readdy.ai/api/search-image?query=Modern%20television%20channel%20logo%20with%20dynamic%20colorful%20design%20representing%20variety%20entertainment%20and%20multimedia%20content&width=80&height=80&seq=7&orientation=squarish',
      isActive: true,
      viewers: 2105,
      category: 'Variedades'
    },
    {
      id: '4',
      name: 'Televiva',
      url: 'https://example.com/televiva.m3u8',
      logo: 'https://readdy.ai/api/search-image?query=Contemporary%20television%20channel%20logo%20with%20vibrant%20energetic%20design%20featuring%20live%20entertainment%20and%20dynamic%20broadcasting%20elements&width=80&height=80&seq=8&orientation=squarish',
      isActive: false,
      viewers: 654,
      category: 'Ao Vivo'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedChannelForImage, setSelectedChannelForImage] = useState<Channel | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    category: 'Entretenimento'
  });
  const [imageData, setImageData] = useState({
    imagePrompt: ''
  });

  const handleAddChannel = () => {
    if (formData.name && formData.url) {
      const newChannel: Channel = {
        id: Date.now().toString(),
        name: formData.name,
        url: formData.url,
        logo: 'https://readdy.ai/api/search-image?query=Television%20channel%20logo%20with%20modern%20design%20elements%20and%20broadcasting%20symbols%20in%20professional%20style&width=80&height=80&seq=9&orientation=squarish',
        isActive: true,
        viewers: 0,
        category: formData.category
      };
      setChannels([...channels, newChannel]);
      setFormData({ name: '', url: '', category: 'Entretenimento' });
      setShowAddModal(false);
    }
  };

  const handleEditChannel = (channel: Channel) => {
    setEditingChannel(channel);
    setFormData({
      name: channel.name,
      url: channel.url,
      category: channel.category
    });
    setShowAddModal(true);
  };

  const handleUpdateChannel = () => {
    if (editingChannel && formData.name && formData.url) {
      setChannels(channels.map(ch => 
        ch.id === editingChannel.id 
          ? { ...ch, name: formData.name, url: formData.url, category: formData.category }
          : ch
      ));
      setEditingChannel(null);
      setFormData({ name: '', url: '', category: 'Entretenimento' });
      setShowAddModal(false);
    }
  };

  const handleChangeImage = (channel: Channel) => {
    setSelectedChannelForImage(channel);
    setImageData({ imagePrompt: '' });
    setShowImageModal(true);
  };

  const handleUpdateImage = () => {
    if (selectedChannelForImage && imageData.imagePrompt) {
      const newImageUrl = `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28imageData.imagePrompt%29%7D&width=80&height=80&seq=${Date.now()}&orientation=squarish`;
      
      setChannels(channels.map(ch => 
        ch.id === selectedChannelForImage.id 
          ? { ...ch, logo: newImageUrl }
          : ch
      ));
      
      setSelectedChannelForImage(null);
      setImageData({ imagePrompt: '' });
      setShowImageModal(false);
    }
  };

  const toggleChannelStatus = (id: string) => {
    setChannels(channels.map(ch => 
      ch.id === id ? { ...ch, isActive: !ch.isActive } : ch
    ));
  };

  const deleteChannel = (id: string) => {
    setChannels(channels.filter(ch => ch.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Gerenciamento de Canais</h2>
        <button
          onClick={() => {
            setEditingChannel(null);
            setFormData({ name: '', url: '', category: 'Entretenimento' });
            setShowAddModal(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>
          Adicionar Canal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {channels.map((channel) => (
          <div key={channel.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="relative group">
                  <img
                    src={channel.logo}
                    alt={channel.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <button
                    onClick={() => handleChangeImage(channel)}
                    className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <i className="ri-image-edit-line text-white text-lg"></i>
                  </button>
                </div>
                <div>
                  <h3 className="text-white font-medium">{channel.name}</h3>
                  <span className="text-purple-300 text-sm">{channel.category}</span>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                channel.isActive 
                  ? 'bg-green-600/20 text-green-400' 
                  : 'bg-red-600/20 text-red-400'
              }`}>
                {channel.isActive ? 'Ativo' : 'Inativo'}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-300">
                <i className="ri-eye-line mr-2"></i>
                {channel.viewers.toLocaleString()} espectadores
              </div>
              <div className="text-xs text-gray-400 truncate">
                {channel.url}
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleEditChannel(channel)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors text-sm whitespace-nowrap"
              >
                <i className="ri-edit-line mr-1"></i>
                Editar
              </button>
              <button
                onClick={() => toggleChannelStatus(channel.id)}
                className={`flex-1 py-2 rounded-lg transition-colors text-sm whitespace-nowrap ${
                  channel.isActive
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {channel.isActive ? 'Desativar' : 'Ativar'}
              </button>
              <button
                onClick={() => deleteChannel(channel.id)}
                className="w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center"
              >
                <i className="ri-delete-bin-line"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal para adicionar/editar canal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-purple-900 rounded-2xl p-6 w-full max-w-md border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">
              {editingChannel ? 'Editar Canal' : 'Adicionar Novo Canal'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Nome do Canal</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  placeholder="Ex: Canal Brasil"
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">URL M3U8</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({...formData, url: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  placeholder="https://exemplo.com/canal.m3u8"
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Categoria</label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white pr-8 appearance-none"
                  >
                    <option value="Entretenimento">Entretenimento</option>
                    <option value="Notícias">Notícias</option>
                    <option value="Esportes">Esportes</option>
                    <option value="Filmes">Filmes</option>
                    <option value="Séries">Séries</option>
                    <option value="Documentários">Documentários</option>
                    <option value="Infantil">Infantil</option>
                    <option value="Música">Música</option>
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Cancelar
              </button>
              <button
                onClick={editingChannel ? handleUpdateChannel : handleAddChannel}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                {editingChannel ? 'Atualizar' : 'Adicionar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal para alterar imagem */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-purple-900 rounded-2xl p-6 w-full max-w-md border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">
              Alterar Imagem do Canal
            </h3>
            
            {selectedChannelForImage && (
              <div className="mb-4">
                <div className="flex items-center space-x-3 mb-4 bg-white/5 rounded-lg p-3">
                  <img
                    src={selectedChannelForImage.logo}
                    alt={selectedChannelForImage.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="text-white font-medium">{selectedChannelForImage.name}</h4>
                    <p className="text-purple-300 text-sm">Imagem atual</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-medium block mb-2">
                  Descrição da Nova Imagem
                </label>
                <textarea
                  value={imageData.imagePrompt}
                  onChange={(e) => setImageData({...imageData, imagePrompt: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 resize-none"
                  placeholder="Descreva como deve ser a nova imagem do canal (ex: logo moderno com cores azuis e design profissional para canal de notícias)"
                  rows={4}
                />
                <p className="text-purple-300 text-xs mt-2">
                  Descreva detalhadamente como deve ser a imagem para melhor resultado
                </p>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowImageModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Cancelar
              </button>
              <button
                onClick={handleUpdateImage}
                disabled={!imageData.imagePrompt}
                className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:opacity-50 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Gerar Nova Imagem
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
