'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const viewershipData = [
  { name: 'Jan', viewers: 4000, subscribers: 2400 },
  { name: 'Fev', viewers: 3000, subscribers: 1398 },
  { name: 'Mar', viewers: 2000, subscribers: 9800 },
  { name: 'Abr', viewers: 2780, subscribers: 3908 },
  { name: 'Mai', viewers: 1890, subscribers: 4800 },
  { name: 'Jun', viewers: 2390, subscribers: 3800 },
  { name: 'Jul', viewers: 3490, subscribers: 4300 }
];

const channelData = [
  { name: 'Tela Brasil TV', viewers: 1543 },
  { name: 'Multimix', viewers: 2105 },
  { name: 'Reviva TV', viewers: 892 },
  { name: 'Televiva', viewers: 654 }
];

const planData = [
  { name: 'Premium', value: 60, color: '#8b5cf6' },
  { name: 'Básico', value: 40, color: '#06b6d4' }
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Analytics e Relatórios</h2>
        <div className="text-purple-200 text-sm">
          Dados atualizados em tempo real
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-purple-600/20 to-purple-700/20 rounded-xl p-4 border border-purple-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm">Total de Espectadores</p>
              <p className="text-2xl font-bold text-white">5.194</p>
              <p className="text-green-400 text-xs">+12% hoje</p>
            </div>
            <i className="ri-eye-line text-3xl text-purple-300"></i>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600/20 to-blue-700/20 rounded-xl p-4 border border-blue-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm">Assinantes Ativos</p>
              <p className="text-2xl font-bold text-white">1.247</p>
              <p className="text-green-400 text-xs">+8% semana</p>
            </div>
            <i className="ri-user-line text-3xl text-blue-300"></i>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600/20 to-green-700/20 rounded-xl p-4 border border-green-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-200 text-sm">Receita Mensal</p>
              <p className="text-2xl font-bold text-white">R$ 24.890</p>
              <p className="text-green-400 text-xs">+15% mês</p>
            </div>
            <i className="ri-money-dollar-circle-line text-3xl text-green-300"></i>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600/20 to-red-700/20 rounded-xl p-4 border border-red-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-200 text-sm">Horas Assistidas</p>
              <p className="text-2xl font-bold text-white">12.5K</p>
              <p className="text-green-400 text-xs">+22% hoje</p>
            </div>
            <i className="ri-time-line text-3xl text-red-300"></i>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Audiência ao Longo do Tempo</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={viewershipData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
              <XAxis dataKey="name" stroke="#ffffff60" />
              <YAxis stroke="#ffffff60" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="viewers" 
                stroke="#8b5cf6" 
                fill="url(#colorViewers)" 
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="subscribers" 
                stroke="#06b6d4" 
                fill="url(#colorSubscribers)" 
                strokeWidth={2}
              />
              <defs>
                <linearGradient id="colorViewers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorSubscribers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Espectadores por Canal</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={channelData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
              <XAxis dataKey="name" stroke="#ffffff60" />
              <YAxis stroke="#ffffff60" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="viewers" fill="#8b5cf6" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Distribuição de Planos</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={planData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {planData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-4 mt-4">
            {planData.map((entry, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: entry.color }}
                ></div>
                <span className="text-gray-300 text-sm">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Estatísticas Rápidas</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Taxa de Retenção</span>
              <span className="text-green-400 font-bold">87%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Tempo Médio Assistindo</span>
              <span className="text-blue-400 font-bold">2h 34m</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Dispositivos Móveis</span>
              <span className="text-purple-400 font-bold">62%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Novos Usuários Hoje</span>
              <span className="text-yellow-400 font-bold">23</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Canais Mais Assistidos</h3>
          <div className="space-y-3">
            {channelData
              .sort((a, b) => b.viewers - a.viewers)
              .map((channel, index) => (
                <div key={channel.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    <span className="text-gray-300">{channel.name}</span>
                  </div>
                  <span className="text-white font-medium">{channel.viewers.toLocaleString()}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}