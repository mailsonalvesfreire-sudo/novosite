
'use client';

interface Channel {
  id: string;
  name: string;
  url: string;
  logo: string;
  isActive: boolean;
}

interface ChannelListProps {
  channels: Channel[];
  selectedChannel: Channel;
  onChannelSelect: (channel: Channel) => void;
}

export default function ChannelList({ channels, selectedChannel, onChannelSelect }: ChannelListProps) {
  const handleChannelClick = (channel: Channel) => {
    onChannelSelect(channel);
    
    // Trigger autoplay after channel selection
    setTimeout(() => {
      const videoElement = document.querySelector('video');
      if (videoElement) {
        videoElement.play().catch(error => {
          console.log('Autoplay prevented by browser:', error);
        });
      }
    }, 500);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <h2 className="text-white text-xl font-bold mb-4 flex items-center">
        <i className="ri-tv-2-line mr-2"></i>
        Canais Disponíveis
      </h2>
      
      <div className="space-y-3">
        {channels.map((channel) => (
          <button
            key={channel.id}
            onClick={() => handleChannelClick(channel)}
            className={`w-full p-4 rounded-xl transition-all duration-200 ${
              selectedChannel.id === channel.id
                ? 'bg-purple-600 border-2 border-purple-400'
                : 'bg-white/5 hover:bg-white/10 border-2 border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3">
              <img
                src={channel.logo}
                alt={channel.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 text-left">
                <h3 className="text-white font-medium">{channel.name}</h3>
                <p className="text-gray-300 text-sm">Clique para assistir automaticamente</p>
              </div>
              <div className="flex items-center space-x-2">
                {selectedChannel.id === channel.id && (
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                )}
                <i className={`ri-play-circle-line text-2xl ${
                  selectedChannel.id === channel.id ? 'text-white' : 'text-gray-400'
                }`}></i>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-xl border border-purple-400/30">
        <div className="flex items-center mb-2">
          <i className="ri-information-line text-purple-300 mr-2"></i>
          <span className="text-purple-300 font-medium">Reprodução Automática</span>
        </div>
        <p className="text-purple-100 text-sm">
          Clique em qualquer canal e o vídeo começará automaticamente. Todos os canais estão disponíveis 24/7.
        </p>
      </div>
    </div>
  );
}
