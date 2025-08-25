
'use client';

import UniversalVideoPlayer from './UniversalVideoPlayer';

interface Channel {
  id: string;
  name: string;
  url: string;
  logo: string;
  isActive: boolean;
}

interface VideoPlayerProps {
  channel: Channel;
}

export default function VideoPlayer({ channel }: VideoPlayerProps) {
  return (
    <div className="bg-black/40 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10">
      <div className="aspect-video bg-gradient-to-br from-gray-900 to-black relative">
        {channel.url && channel.url !== 'https://example.com/telabrasilv.m3u8' ? (
          <UniversalVideoPlayer
            src={channel.url}
            title={channel.name}
            autoplay={false}
            controls={true}
            className="w-full h-full"
          />
        ) : (
          <>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-play-fill text-white text-2xl"></i>
                </div>
                <h3 className="text-white text-xl font-bold mb-2">{channel.name}</h3>
                <p className="text-gray-300">Player Universal - Suporta MP4, M3U8, WebM e mais</p>
                <p className="text-gray-400 text-sm mt-1">Configure uma URL válida no painel administrativo</p>
              </div>
            </div>
            
            <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
              <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
              AO VIVO
            </div>
            
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={channel.logo}
                      alt={channel.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="text-white font-medium">{channel.name}</h4>
                      <p className="text-gray-300 text-sm">Transmissão ao vivo</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                      <i className="ri-volume-up-line text-white"></i>
                    </button>
                    <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                      <i className="ri-fullscreen-line text-white"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
