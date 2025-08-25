
'use client';

import { useState, useRef } from 'react';

interface BrandSettings {
  siteName: string;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  description: string;
}

export default function BrandManagement() {
  const [settings, setSettings] = useState<BrandSettings>({
    siteName: 'StreamTV',
    logoUrl: '',
    faviconUrl: '',
    primaryColor: '#7c3aed',
    description: 'Plataforma de streaming com canais ao vivo e conteúdo sob demanda'
  });

  const [isLoading, setIsLoading] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const faviconInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      alert('Configurações de marca salvas com sucesso!');
    }, 1500);
  };

  const generateLogo = () => {
    const logoUrl = `https://readdy.ai/api/search-image?query=Modern%20television%20streaming%20platform%20logo%20with%20gradient%20purple%20colors%2C%20professional%20broadcasting%20design%2C%20clean%20typography%2C%20minimalist%20style%20background%20for%20$%7Bsettings.siteName%7D&width=200&height=80&seq=logo${Date.now()}&orientation=landscape`;
    setSettings({...settings, logoUrl});
  };

  const generateFavicon = () => {
    const faviconUrl = `https://readdy.ai/api/search-image?query=Television%20streaming%20platform%20favicon%20icon%2C%20purple%20gradient%20colors%2C%20TV%20symbol%2C%20broadcasting%20icon%2C%20square%20format%2C%20modern%20minimal%20design%20for%20$%7Bsettings.siteName%7D&width=32&height=32&seq=favicon${Date.now()}&orientation=squarish`;
    setSettings({...settings, faviconUrl});
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setSettings({...settings, logoUrl: result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFaviconFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setSettings({...settings, faviconUrl: result});
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Gerenciamento de Marca</h2>
        <button
          onClick={handleSave}
          disabled={isLoading}
          className="bg-green-600 hover:bg-green-700 disabled:bg-green-800 text-white px-6 py-2 rounded-lg transition-colors flex items-center whitespace-nowrap"
        >
          {isLoading ? (
            <>
              <i className="ri-loader-4-line animate-spin mr-2"></i>
              Salvando...
            </>
          ) : (
            <>
              <i className="ri-save-line mr-2"></i>
              Salvar Alterações
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configurações Básicas */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center">
            <i className="ri-settings-3-line mr-2"></i>
            Configurações Básicas
          </h3>

          <div>
            <label className="text-white text-sm font-medium block mb-2">Nome do Site</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({...settings, siteName: e.target.value})}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Ex: StreamTV"
            />
          </div>

          <div>
            <label className="text-white text-sm font-medium block mb-2">Descrição</label>
            <textarea
              value={settings.description}
              onChange={(e) => setSettings({...settings, description: e.target.value})}
              rows={3}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              placeholder="Descrição da plataforma"
            />
          </div>

          <div>
            <label className="text-white text-sm font-medium block mb-2">Cor Primária</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={settings.primaryColor}
                onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                className="w-16 h-12 rounded-lg border border-white/20 bg-transparent"
              />
              <input
                type="text"
                value={settings.primaryColor}
                onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="#7c3aed"
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white flex items-center mb-6">
            <i className="ri-eye-line mr-2"></i>
            Preview
          </h3>

          <div className="bg-black rounded-lg p-4 space-y-4">
            {/* Header Preview */}
            <div className="flex items-center space-x-3 pb-4 border-b border-gray-700">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: settings.primaryColor }}>
                {settings.logoUrl ? (
                  <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                ) : (
                  <i className="ri-tv-line text-white"></i>
                )}
              </div>
              <span className="font-['Pacifico'] text-xl text-white">{settings.siteName}</span>
              {settings.faviconUrl && (
                <div className="ml-auto">
                  <img src={settings.faviconUrl} alt="Favicon" className="w-4 h-4" />
                </div>
              )}
            </div>
            
            {/* Content Preview */}
            <div className="text-center py-6">
              <h1 className="text-2xl font-bold text-white mb-2">{settings.siteName}</h1>
              <p className="text-gray-300 text-sm">{settings.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Logo e Favicon */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Logo */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white flex items-center mb-4">
            <i className="ri-image-line mr-2"></i>
            Logotipo do Site
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-white text-sm font-medium block mb-2">Adicionar Logotipo</label>
              
              {/* Botões de Upload e Gerar */}
              <div className="flex space-x-2 mb-3">
                <button
                  onClick={() => logoInputRef.current?.click()}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-colors whitespace-nowrap flex items-center justify-center"
                >
                  <i className="ri-upload-2-line mr-2"></i>
                  Enviar Arquivo
                </button>
                <button
                  onClick={generateLogo}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-colors whitespace-nowrap flex items-center justify-center"
                >
                  <i className="ri-magic-line mr-2"></i>
                  Gerar com IA
                </button>
              </div>

              {/* Input de Upload Oculto */}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoFileChange}
                className="hidden"
              />

              {/* Input de URL */}
              <input
                type="url"
                value={settings.logoUrl}
                onChange={(e) => setSettings({...settings, logoUrl: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ou cole a URL da imagem aqui..."
              />
              
              <p className="text-xs text-purple-300 mt-1">
                Recomendado: PNG com fundo transparente, dimensões 200x80px
              </p>
            </div>

            {settings.logoUrl && (
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-sm text-purple-300 mb-2">Preview do Logotipo:</p>
                <div className="bg-black rounded-lg p-4 flex items-center justify-center">
                  <img 
                    src={settings.logoUrl} 
                    alt="Logo Preview" 
                    className="max-h-16 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Favicon */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white flex items-center mb-4">
            <i className="ri-bookmark-line mr-2"></i>
            Favicon
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-white text-sm font-medium block mb-2">Adicionar Favicon</label>
              
              {/* Botões de Upload e Gerar */}
              <div className="flex space-x-2 mb-3">
                <button
                  onClick={() => faviconInputRef.current?.click()}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-colors whitespace-nowrap flex items-center justify-center"
                >
                  <i className="ri-upload-2-line mr-2"></i>
                  Enviar Arquivo
                </button>
                <button
                  onClick={generateFavicon}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-colors whitespace-nowrap flex items-center justify-center"
                >
                  <i className="ri-magic-line mr-2"></i>
                  Gerar com IA
                </button>
              </div>

              {/* Input de Upload Oculto */}
              <input
                ref={faviconInputRef}
                type="file"
                accept="image/*"
                onChange={handleFaviconFileChange}
                className="hidden"
              />

              {/* Input de URL */}
              <input
                type="url"
                value={settings.faviconUrl}
                onChange={(e) => setSettings({...settings, faviconUrl: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ou cole a URL da imagem aqui..."
              />
              
              <p className="text-xs text-purple-300 mt-1">
                Recomendado: ICO ou PNG, dimensões 32x32px ou 16x16px
              </p>
            </div>

            {settings.faviconUrl && (
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-sm text-purple-300 mb-2">Preview do Favicon:</p>
                <div className="bg-white/10 rounded-lg p-4 flex items-center space-x-3">
                  <img 
                    src={settings.faviconUrl} 
                    alt="Favicon Preview" 
                    className="w-8 h-8 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span className="text-white text-sm">{settings.siteName}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Instruções */}
      <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-6">
        <h3 className="text-lg font-bold text-blue-200 flex items-center mb-3">
          <i className="ri-information-line mr-2"></i>
          Como aplicar as alterações
        </h3>
        <div className="space-y-2 text-blue-100 text-sm">
          <p>• <strong>Upload de Arquivo:</strong> Clique em "Enviar Arquivo" para fazer upload direto do computador/celular</p>
          <p>• <strong>Gerar com IA:</strong> Use o botão "Gerar com IA" para criar automaticamente</p>
          <p>• <strong>URL Manual:</strong> Cole diretamente o link de uma imagem hospedada online</p>
          <p>• O logotipo será exibido no cabeçalho de todas as páginas</p>
          <p>• O favicon aparecerá na aba do navegador e nos favoritos</p>
          <p>• Clique em "Salvar Alterações" para aplicar as configurações</p>
        </div>
      </div>
    </div>
  );
}
