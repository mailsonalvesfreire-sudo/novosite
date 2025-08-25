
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
  isActive: boolean;
}

export default function ScheduleManagement() {
  const [schedules, setSchedules] = useState<Schedule[]>([
    {
      id: '1',
      programName: 'Jornal da Manhã',
      channelId: '1',
      channelName: 'Tela Brasil TV',
      startTime: '06:00',
      endTime: '08:00',
      days: ['segunda', 'terça', 'quarta', 'quinta', 'sexta'],
      isActive: true
    },
    {
      id: '2',
      programName: 'Novela das Seis',
      channelId: '1',
      channelName: 'Tela Brasil TV',
      startTime: '18:00',
      endTime: '19:00',
      days: ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
      isActive: true
    },
    {
      id: '3',
      programName: 'Cinema Nacional',
      channelId: '2',
      channelName: 'Reviva TV',
      startTime: '20:00',
      endTime: '22:00',
      days: ['sábado', 'domingo'],
      isActive: true
    },
    {
      id: '4',
      programName: 'Show de Variedades',
      channelId: '3',
      channelName: 'Multimix',
      startTime: '21:00',
      endTime: '23:00',
      days: ['sexta', 'sábado'],
      isActive: true
    },
    {
      id: '5',
      programName: 'Documentário',
      channelId: '4',
      channelName: 'Televiva',
      startTime: '14:00',
      endTime: '15:30',
      days: ['domingo'],
      isActive: true
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    programName: '',
    channelId: '',
    startTime: '',
    endTime: '',
    days: [] as string[]
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  const channels = [
    { id: '1', name: 'Tela Brasil TV' },
    { id: '2', name: 'Reviva TV' },
    { id: '3', name: 'Multimix' },
    { id: '4', name: 'Televiva' }
  ];

  const weekDays = [
    'domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'
  ];

  const weekDaysShort = [
    'Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const isCurrentlyPlaying = (schedule: Schedule) => {
    const now = currentTime;
    const currentDay = weekDays[now.getDay()];
    const currentTimeStr = now.toTimeString().slice(0, 5);
    
    return schedule.days.includes(currentDay) &&
           currentTimeStr >= schedule.startTime &&
           currentTimeStr < schedule.endTime;
  };

  const handleAddSchedule = () => {
    if (formData.programName && formData.channelId && formData.startTime && formData.endTime && formData.days.length > 0) {
      const channelName = channels.find(ch => ch.id === formData.channelId)?.name || '';
      const newSchedule: Schedule = {
        id: Date.now().toString(),
        programName: formData.programName,
        channelId: formData.channelId,
        channelName,
        startTime: formData.startTime,
        endTime: formData.endTime,
        days: formData.days,
        isActive: true
      };
      setSchedules([...schedules, newSchedule]);
      setFormData({
        programName: '',
        channelId: '',
        startTime: '',
        endTime: '',
        days: []
      });
      setShowAddModal(false);
    }
  };

  const toggleDay = (day: string) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
  };

  const deleteSchedule = (id: string) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Grade de Programação</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center whitespace-nowrap"
        >
          <i className="ri-add-line mr-2"></i>
          Adicionar Programa
        </button>
      </div>

      {/* Current Time Display */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <i className="ri-time-line text-purple-300 text-xl mr-3"></i>
            <div>
              <p className="text-white font-medium">Horário Atual (Brasília)</p>
              <p className="text-purple-300 text-sm">
                {currentTime.toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  day: '2-digit', 
                  month: '2-digit', 
                  year: 'numeric' 
                })}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-white">
              {currentTime.toTimeString().slice(0, 5)}
            </p>
          </div>
        </div>
      </div>

      {/* Schedule Grid - Melhorada com mais espaçamento */}
      <div className="space-y-8">
        {channels.map((channel) => (
          <div key={channel.id} className="bg-white/5 rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <i className="ri-tv-2-line mr-3 text-purple-400"></i>
              {channel.name}
            </h3>
            
            <div className="space-y-4">
              {schedules
                .filter(s => s.channelId === channel.id)
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map((schedule) => (
                  <div
                    key={schedule.id}
                    className={`p-6 rounded-xl border transition-all duration-300 ${
                      isCurrentlyPlaying(schedule)
                        ? 'bg-white/20 border-white shadow-lg shadow-white/10 text-white'
                        : 'bg-white/5 border-white/10 text-purple-200 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <h4 className={`text-lg font-semibold ${isCurrentlyPlaying(schedule) ? 'text-white' : 'text-purple-100'}`}>
                          {schedule.programName}
                        </h4>
                        {isCurrentlyPlaying(schedule) && (
                          <div className="flex items-center bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                            AO VIVO
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => deleteSchedule(schedule.id)}
                        className="w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center opacity-70 hover:opacity-100"
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center text-sm">
                          <i className="ri-time-line mr-2 text-purple-400"></i>
                          <span className={`font-medium ${isCurrentlyPlaying(schedule) ? 'text-white' : 'text-purple-300'}`}>
                            {schedule.startTime} - {schedule.endTime}
                          </span>
                        </div>
                        
                        <div className="flex items-center">
                          <i className="ri-calendar-line mr-2 text-purple-400"></i>
                          <div className="flex flex-wrap gap-2">
                            {schedule.days.map((day) => (
                              <span
                                key={day}
                                className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  isCurrentlyPlaying(schedule)
                                    ? 'bg-white/20 text-white'
                                    : 'bg-purple-600/20 text-purple-300'
                                }`}
                              >
                                {weekDaysShort[weekDays.indexOf(day)]}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              
              {schedules.filter(s => s.channelId === channel.id).length === 0 && (
                <div className="text-center py-12 text-purple-300">
                  <i className="ri-calendar-line text-4xl mb-3 block text-purple-400"></i>
                  <p className="text-lg">Nenhum programa agendado</p>
                  <p className="text-sm mt-1">Clique em "Adicionar Programa" para criar a programação</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Schedule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-purple-900 rounded-2xl p-6 w-full max-w-md border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">Adicionar Programa</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Nome do Programa</label>
                <input
                  type="text"
                  value={formData.programName}
                  onChange={(e) => setFormData({...formData, programName: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
                  placeholder="Ex: Jornal da Tarde"
                />
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Canal</label>
                <div className="relative">
                  <select
                    value={formData.channelId}
                    onChange={(e) => setFormData({...formData, channelId: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white pr-8 appearance-none"
                  >
                    <option value="">Selecione um canal</option>
                    {channels.map((channel) => (
                      <option key={channel.id} value={channel.id}>{channel.name}</option>
                    ))}
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Horário de Início</label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Horário de Término</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
                  />
                </div>
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Dias da Semana</label>
                <div className="grid grid-cols-4 gap-2">
                  {weekDays.map((day, index) => (
                    <button
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        formData.days.includes(day)
                          ? 'bg-purple-600 text-white'
                          : 'bg-white/10 text-purple-200 hover:bg-white/20'
                      }`}
                    >
                      {weekDaysShort[index]}
                    </button>
                  ))}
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
                onClick={handleAddSchedule}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Adicionar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
