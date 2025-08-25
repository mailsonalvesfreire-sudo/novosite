
'use client';

import { useState, useEffect } from 'react';

interface Schedule {
  id: string;
  programName: string;
  channelId: string;
  channelName: string;
  startTime: string;
  endTime: string;
  days: string[];
}

export default function ScheduleGrid() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string>('');
  const [scrollPosition, setScrollPosition] = useState(0);

  const schedules: Schedule[] = [
    {
      id: '1',
      programName: 'Jornal da Manhã',
      channelId: '1',
      channelName: 'Tela Brasil TV',
      startTime: '06:00',
      endTime: '08:00',
      days: ['segunda', 'terça', 'quarta', 'quinta', 'sexta']
    },
    {
      id: '2',
      programName: 'Novela das Seis',
      channelId: '1',
      channelName: 'Tela Brasil TV',
      startTime: '18:00',
      endTime: '19:00',
      days: ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
    },
    {
      id: '3',
      programName: 'Cinema Nacional',
      channelId: '2',
      channelName: 'Reviva TV',
      startTime: '20:00',
      endTime: '22:00',
      days: ['sábado', 'domingo']
    },
    {
      id: '4',
      programName: 'Show de Variedades',
      channelId: '3',
      channelName: 'Multimix',
      startTime: '21:00',
      endTime: '23:00',
      days: ['sexta', 'sábado']
    },
    {
      id: '5',
      programName: 'Telejornal',
      channelId: '4',
      channelName: 'Televiva',
      startTime: '19:30',
      endTime: '20:30',
      days: ['segunda', 'terça', 'quarta', 'quinta', 'sexta']
    },
    {
      id: '6',
      programName: 'Filme da Tarde',
      channelId: '1',
      channelName: 'Tela Brasil TV',
      startTime: '14:00',
      endTime: '16:30',
      days: ['segunda', 'terça', 'quarta', 'quinta', 'sexta']
    },
    {
      id: '7',
      programName: 'Clássicos do Rock',
      channelId: '3',
      channelName: 'Multimix',
      startTime: '15:00',
      endTime: '17:00',
      days: ['sábado', 'domingo']
    },
    {
      id: '8',
      programName: 'Documentários',
      channelId: '2',
      channelName: 'Reviva TV',
      startTime: '22:00',
      endTime: '23:30',
      days: ['segunda', 'terça', 'quarta', 'quinta']
    },
    {
      id: '9',
      programName: 'Brasil Notícias',
      channelId: '1',
      channelName: 'Tela Brasil TV',
      startTime: '12:00',
      endTime: '13:00',
      days: ['segunda', 'terça', 'quarta', 'quinta', 'sexta']
    },
    {
      id: '10',
      programName: 'Esporte Total',
      channelId: '1',
      channelName: 'Tela Brasil TV',
      startTime: '22:00',
      endTime: '23:30',
      days: ['sábado', 'domingo']
    }
  ];

  const channels = [
    { id: '1', name: 'Tela Brasil TV', logo: 'https://readdy.ai/api/search-image?query=Brazilian%20television%20channel%20logo%20with%20elegant%20design%20featuring%20modern%20typography%20and%20vibrant%20colors%20representing%20Brazilian%20culture%20and%20entertainment&width=60&height=60&seq=10&orientation=squarish' },
    { id: '2', name: 'Reviva TV', logo: 'https://readdy.ai/api/search-image?query=Television%20channel%20logo%20with%20retro%20vintage%20design%20elements%20featuring%20classic%20entertainment%20themes%20and%20nostalgic%20colors&width=60&height=60&seq=11&orientation=squarish' },
    { id: '3', name: 'Multimix', logo: 'https://readdy.ai/api/search-image?query=Modern%20television%20channel%20logo%20with%20dynamic%20colorful%20design%20representing%20variety%20entertainment%20and%20multimedia%20content&width=60&height=60&seq=12&orientation=squarish' },
    { id: '4', name: 'Televiva', logo: 'https://readdy.ai/api/search-image?query=Contemporary%20television%20channel%20logo%20with%20vibrant%20energetic%20design%20featuring%20live%20entertainment%20and%20dynamic%20broadcasting%20elements&width=60&height=60&seq=13&orientation=squarish' }
  ];

  const weekDays = [
    { key: 'domingo', label: 'Dom' },
    { key: 'segunda', label: 'Seg' },
    { key: 'terça', label: 'Ter' },
    { key: 'quarta', label: 'Qua' },
    { key: 'quinta', label: 'Qui' },
    { key: 'sexta', label: 'Sex' },
    { key: 'sábado', label: 'Sáb' }
  ];

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0') + ':00');
  const ITEMS_PER_PAGE = 6; // Número de horários visíveis por vez

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    setCurrentTime(now);

    const currentDay = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][now.getDay()];
    setSelectedDay(currentDay);

    // Posicionar no horário atual
    const currentHour = now.getHours();
    const currentPosition = Math.max(0, currentHour - 2);
    setScrollPosition(currentPosition);

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const handleScrollLeft = () => {
    setScrollPosition(prev => Math.max(0, prev - ITEMS_PER_PAGE));
  };

  const handleScrollRight = () => {
    setScrollPosition(prev => Math.min(hours.length - ITEMS_PER_PAGE, prev + ITEMS_PER_PAGE));
  };

  const isCurrentlyPlaying = (schedule: Schedule) => {
    if (!currentTime) return false;

    const now = currentTime;
    const currentDay = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][now.getDay()];
    const currentTimeStr = now.toTimeString().slice(0, 5);

    return schedule.days.includes(currentDay) &&
           currentTimeStr >= schedule.startTime &&
           currentTimeStr < schedule.endTime &&
           selectedDay === currentDay;
  };

  const getCurrentProgram = (channelId: string) => {
    if (!currentTime) return null;

    const now = currentTime;
    const currentDay = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][now.getDay()];
    const currentTimeStr = now.toTimeString().slice(0, 5);

    return schedules.find(schedule =>
      schedule.channelId === channelId &&
      schedule.days.includes(selectedDay) &&
      currentTimeStr >= schedule.startTime &&
      currentTimeStr < schedule.endTime &&
      selectedDay === currentDay
    );
  };

  const getScheduleForHour = (channelId: string, hour: string) => {
    return schedules.find(schedule =>
      schedule.channelId === channelId &&
      schedule.days.includes(selectedDay) &&
      hour >= schedule.startTime &&
      hour < schedule.endTime
    );
  };

  if (!mounted || !currentTime) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-3 md:p-6 border border-white/20">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-white">Programação</h2>
          <div className="text-right">
            <p className="text-white font-medium">--:--</p>
            <p className="text-purple-300 text-sm">Carregando...</p>
          </div>
        </div>
        <div className="animate-pulse">
          <div className="h-8 bg-white/5 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 bg-white/5 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-3 md:p-6 border border-white/20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 md:mb-6 space-y-4 md:space-y-0">
        <h2 className="text-xl md:text-2xl font-bold text-white">Programação</h2>

        <div className="flex items-center space-x-4">
          <div className="text-right" suppressHydrationWarning={true}>
            <p className="text-white font-medium">
              {currentTime.toTimeString().slice(0, 5)}
            </p>
            <p className="text-purple-300 text-sm">
              {currentTime.toLocaleDateString('pt-BR', { weekday: 'long' })}
            </p>
          </div>
        </div>
      </div>

      {/* Seletor de Dias da Semana */}
      <div className="mb-6">
        <div className="flex overflow-x-auto gap-2 pb-2">
          {weekDays.map((day) => (
            <button
              key={day.key}
              onClick={() => setSelectedDay(day.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                selectedDay === day.key
                  ? 'bg-purple-600 text-white border-2 border-purple-400'
                  : 'bg-white/5 text-purple-200 border-2 border-white/10 hover:bg-white/10'
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden">
        {/* Header com navegação por setas */}
        <div className="mb-4">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-purple-600/20 rounded-lg px-4 py-2 border border-purple-400/30">
              <div className="flex items-center space-x-2">
                <i className="ri-time-line text-purple-300"></i>
                <span className="text-purple-200 text-sm font-medium">
                  Agora: {currentTime.toTimeString().slice(0, 5)}
                </span>
              </div>
            </div>
          </div>

          {/* Controles de navegação */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handleScrollLeft}
              disabled={scrollPosition === 0}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                scrollPosition === 0
                  ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                  : 'bg-purple-600/30 text-purple-200 hover:bg-purple-600/50'
              }`}
            >
              <i className="ri-arrow-left-line text-lg"></i>
            </button>

            <div className="flex-1 mx-4">
              <div className="flex justify-center space-x-2 md:space-x-4">
                {hours.slice(scrollPosition, scrollPosition + ITEMS_PER_PAGE).map((hour, index) => {
                  const actualIndex = scrollPosition + index;
                  const isCurrentHour = currentTime.getHours().toString().padStart(2, '0') + ':00' === hour;
                  return (
                    <div
                      key={hour}
                      className={`w-16 md:w-20 text-center text-xs md:text-sm font-medium whitespace-nowrap relative ${
                        isCurrentHour
                          ? 'text-purple-200 bg-purple-600/20 rounded px-2 py-1'
                          : 'text-purple-300'
                      }`}
                    >
                      {isCurrentHour && (
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                          <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-purple-400"></div>
                        </div>
                      )}
                      {hour}
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleScrollRight}
              disabled={scrollPosition >= hours.length - ITEMS_PER_PAGE}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                scrollPosition >= hours.length - ITEMS_PER_PAGE
                  ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                  : 'bg-purple-600/30 text-purple-200 hover:bg-purple-600/50'
              }`}
            >
              <i className="ri-arrow-right-line text-lg"></i>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {channels.map((channel) => {
            const currentProgram = getCurrentProgram(channel.id);

            return (
              <div key={channel.id}>
                {/* Informações do canal */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10 mb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={channel.logo}
                        alt={channel.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="text-white font-medium">{channel.name}</h3>
                        {currentProgram && (
                          <div className="text-purple-200 text-sm mt-1">
                            Agora: {currentProgram.programName}
                          </div>
                        )}
                      </div>
                    </div>
                    {currentProgram && (
                      <div className="flex flex-col items-end">
                        <div className="flex items-center mb-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                          <span className="text-red-400 text-sm font-medium">AO VIVO</span>
                        </div>
                        <div className="text-purple-300 text-sm">
                          {currentProgram.startTime} - {currentProgram.endTime}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Grade de programação */}
                <div className="flex justify-center mb-6">
                  <div className="flex space-x-2 md:space-x-4">
                    {hours.slice(scrollPosition, scrollPosition + ITEMS_PER_PAGE).map((hour) => {
                      const program = getScheduleForHour(channel.id, hour);
                      const isLive = currentProgram && program && program.id === currentProgram.id;
                      const isCurrentHour = currentTime.getHours().toString().padStart(2, '0') + ':00' === hour;

                      return (
                        <div
                          key={hour}
                          className={`w-32 md:w-40 h-20 md:h-24 rounded-lg text-xs p-2 md:p-3 border transition-all flex flex-col justify-center relative ${
                            isLive
                              ? 'bg-red-600 border-red-400 text-white shadow-lg'
                              : program
                              ? 'bg-purple-600/30 border-purple-400/50 text-purple-100'
                              : 'bg-white/5 border-white/10 text-gray-400'
                          } ${isCurrentHour ? 'ring-2 ring-purple-400/50' : ''}`}
                        >
                          {isCurrentHour && (
                            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                              <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-purple-400"></div>
                            </div>
                          )}

                          {program && (
                            <>
                              <div className="font-medium text-center leading-tight mb-1 text-xs">
                                {program.programName.length > 20
                                  ? program.programName.substring(0, 20) + '...'
                                  : program.programName}
                              </div>
                              <div className="text-xs opacity-75 text-center">
                                {program.startTime} - {program.endTime}
                              </div>
                              {isLive && (
                                <div className="text-xs text-red-300 text-center font-bold mt-1">
                                  AO VIVO
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
