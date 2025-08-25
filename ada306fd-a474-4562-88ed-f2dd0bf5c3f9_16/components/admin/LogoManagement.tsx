'use client';

import { useState } from 'react';

interface Logo {
  id: string;
  name: string;
  imageUrl: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  isActive: boolean;
  createdAt: string;
}

export default function LogoManagement() {
  const [logos, setLogos] = useState<Logo[]>([
    {
      id: '1',
      name: 'Logo Principal',
      imageUrl: 'https://readdy.ai/api/search-image?query=Television%20channel%20watermark%20logo%20with%20transparent%20background%20and%20professional%20broadcasting%20design%20elements&width=150&height=80&seq=25&orientation=landscape',
      position: 'bottom-right',
      isActive: true,
      createdAt: '2024-01-15'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingLogo, setEditingLogo] = useState<Logo | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    imageUrl: '',
    position: 'bottom-right' as Logo['position']
  });

  const positions = [
    { value: 'top-left', label: 'Superior Esquerdo' },
    { value: 'top-right', label: 'Superior Direito' },
    { value: 'bottom-left', label: 'Inferior Esquerdo' },
    { value: 'bottom-right', label: 'Inferior Direito' }
  ] as const;

  const handleAddLogo = () => {
    if (formData.name && formData.imageUrl) {
      const newLogo: Logo = {
        id: Date.now().toString(),
        name: formData.name,
        imageUrl: formData.imageUrl,
        position: formData.position,
        isActive: true,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setLogos([...logos, newLogo]);
      setFormData({ name: '', imageUrl: '', position: 'bottom-right' });
      setShowAddModal(false);
    }
  };

  const handleEditLogo = (logo: Logo) => {
    setEditingLogo(logo);
    setFormData({
      name: logo.name,
      imageUrl: logo.imageUrl,
      position: logo.position
    });
    setShowAddModal(true);
  };

  const handleUpdateLogo = () => {
    if (editingLogo && formData.name && formData.imageUrl) {
      setLogos(logos.map(logo => 
        logo.id === editingLogo.id 
          ? { ...logo, name: formData.name, imageUrl: formData.imageUrl, position: formData.position }
          : logo
      ));
      setEditingLogo(null);
      setFormData({ name: '', imageUrl: '', position: 'bottom-right' });
      setShowAddModal(false);
    }
  };

  const toggleLogoStatus = (id: string) => {
    setLogos(logos.map(logo => 
      logo.id === id ? { ...logo, isActive: !logo.isActive } : logo
    ));
  };

  const deleteLogo = (id: string) => {
    setLogos(logos.filter(logo => logo.id !== id));
  };

  const getPositionLabel = (position: Logo['position']) => {
    return positions.find(p => p.value === position)?.label || position;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Gerenciamento de Logo</h2>
        <button
          onClick={() => {
            setEditingLogo(null);
            setFormData({ name: '', imageUrl: '', position: 'bottom-right' });
            setShowAddModal(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>
          Adicionar Logo
        </button>
      </div>

      {/* Preview */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Preview do Player</h3>
        <div className="relative bg-black rounded-lg aspect-video flex items-center justify-center">
          <div className="text-white text-center">
            <i className="ri-play-circle-line text-6xl mb-2 block"></i>
            <p>Player de Vídeo</p>
          </div>
          
          {/* Render active logos */}
          {logos.filter(logo => logo.isActive).map((logo) => (
            <img
              key={logo.id}
              src={logo.imageUrl}
              alt={logo.name}
              className={`absolute w-20 h-auto opacity-80 ${
                logo.position === 'top-left' ? 'top-4 left-4' :
                logo.position === 'top-right' ? 'top-4 right-4' :
                logo.position === 'bottom-left' ? 'bottom-4 left-4' :
                'bottom-4 right-4'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {logos.map((logo) => (
          <div key={logo.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="relative mb-4">
              <img
                src={logo.imageUrl}
                alt={logo.name}
                className="w-full h-32 object-contain bg-gray-800 rounded-lg"
              />
              <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
                logo.isActive 
                  ? 'bg-green-600/20 text-green-400' 
                  : 'bg-red-600/20 text-red-400'
              }`}>
                {logo.isActive ? 'Ativo' : 'Inativo'}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <h3 className="text-white font-medium">{logo.name}</h3>
              <div className="flex items-center text-sm text-gray-300">
                <i className="ri-map-pin-line mr-2"></i>
                {getPositionLabel(logo.position)}
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <i className="ri-calendar-line mr-2"></i>
                {new Date(logo.createdAt).toLocaleDateString('pt-BR')}
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleEditLogo(logo)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors text-sm whitespace-nowrap"
              >
                <i className="ri-edit-line mr-1"></i>
                Editar
              </button>
              <button
                onClick={() => toggleLogoStatus(logo.id)}
                className={`flex-1 py-2 rounded-lg transition-colors text-sm whitespace-nowrap ${
                  logo.isActive
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {logo.isActive ? 'Desativar' : 'Ativar'}
              </button>
              <button
                onClick={() => deleteLogo(logo.id)}
                className="w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center"
              >
                <i className="ri-delete-bin-line"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Logo Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-purple-900 rounded-2xl p-6 w-full max-w-md border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">
              {editingLogo ? 'Editar Logo' : 'Adicionar Nova Logo'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Nome da Logo</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  placeholder="Ex: Logo Canal Principal"
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">URL da Imagem</label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  placeholder="https://exemplo.com/logo.png"
                />
                <p className="text-xs text-purple-300 mt-1">
                  Recomendado: PNG com fundo transparente, dimensões 150x80px
                </p>
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Posição no Player</label>
                <div className="relative">
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value as Logo['position']})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white pr-8 appearance-none"
                  >
                    {positions.map((position) => (
                      <option key={position.value} value={position.value}>
                        {position.label}
                      </option>
                    ))}
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                </div>
              </div>

              {/* Preview */}
              {formData.imageUrl && (
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Preview</label>
                  <div className="relative bg-black rounded-lg aspect-video flex items-center justify-center">
                    <div className="text-white text-center">
                      <i className="ri-play-circle-line text-4xl mb-1 block"></i>
                      <p className="text-sm">Player</p>
                    </div>
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className={`absolute w-16 h-auto opacity-80 ${
                        formData.position === 'top-left' ? 'top-2 left-2' :
                        formData.position === 'top-right' ? 'top-2 right-2' :
                        formData.position === 'bottom-left' ? 'bottom-2 left-2' :
                        'bottom-2 right-2'
                      }`}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Cancelar
              </button>
              <button
                onClick={editingLogo ? handleUpdateLogo : handleAddLogo}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                {editingLogo ? 'Atualizar' : 'Adicionar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}