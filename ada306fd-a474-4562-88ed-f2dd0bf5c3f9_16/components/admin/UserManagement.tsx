'use client';

import { useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: string;
  joinDate: string;
  lastActive: string;
}

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Maria Silva',
      email: 'maria.silva@email.com',
      plan: 'Premium',
      status: 'Ativo',
      joinDate: '2024-01-15',
      lastActive: '2024-12-10'
    },
    {
      id: '2',
      name: 'João Santos',
      email: 'joao.santos@email.com',
      plan: 'Básico',
      status: 'Ativo',
      joinDate: '2024-02-20',
      lastActive: '2024-12-09'
    },
    {
      id: '3',
      name: 'Ana Costa',
      email: 'ana.costa@email.com',
      plan: 'Premium',
      status: 'Suspenso',
      joinDate: '2024-03-10',
      lastActive: '2024-11-28'
    },
    {
      id: '4',
      name: 'Carlos Oliveira',
      email: 'carlos.oliveira@email.com',
      plan: 'Básico',
      status: 'Ativo',
      joinDate: '2024-04-05',
      lastActive: '2024-12-10'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = filterPlan === 'all' || user.plan === filterPlan;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const toggleUserStatus = (userId: string) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'Ativo' ? 'Suspenso' : 'Ativo' }
        : user
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <h2 className="text-2xl font-bold text-white">Gerenciamento de Usuários</h2>
        <div className="text-purple-200">
          Total: {users.length} usuários
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/5 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-400">{users.filter(u => u.status === 'Ativo').length}</div>
          <div className="text-green-300 text-sm">Usuários Ativos</div>
        </div>
        <div className="bg-white/5 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-purple-400">{users.filter(u => u.plan === 'Premium').length}</div>
          <div className="text-purple-300 text-sm">Plano Premium</div>
        </div>
        <div className="bg-white/5 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-blue-400">{users.filter(u => u.plan === 'Básico').length}</div>
          <div className="text-blue-300 text-sm">Plano Básico</div>
        </div>
        <div className="bg-white/5 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-red-400">{users.filter(u => u.status === 'Suspenso').length}</div>
          <div className="text-red-300 text-sm">Suspensos</div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400"
          />
        </div>
        <div className="relative">
          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white pr-8 appearance-none"
          >
            <option value="all">Todos os Planos</option>
            <option value="Premium">Premium</option>
            <option value="Básico">Básico</option>
          </select>
          <i className="ri-arrow-down-s-line absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
        </div>
        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white pr-8 appearance-none"
          >
            <option value="all">Todos os Status</option>
            <option value="Ativo">Ativo</option>
            <option value="Suspenso">Suspenso</option>
          </select>
          <i className="ri-arrow-down-s-line absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
        </div>
      </div>

      <div className="bg-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 text-purple-200 font-medium">Usuário</th>
                <th className="text-left p-4 text-purple-200 font-medium">Plano</th>
                <th className="text-left p-4 text-purple-200 font-medium">Status</th>
                <th className="text-left p-4 text-purple-200 font-medium">Data de Ingresso</th>
                <th className="text-left p-4 text-purple-200 font-medium">Última Atividade</th>
                <th className="text-left p-4 text-purple-200 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="text-white font-medium">{user.name}</div>
                        <div className="text-gray-400 text-sm">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.plan === 'Premium'
                        ? 'bg-purple-600/20 text-purple-300'
                        : 'bg-blue-600/20 text-blue-300'
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === 'Ativo'
                        ? 'bg-green-600/20 text-green-400'
                        : 'bg-red-600/20 text-red-400'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-300">
                    {new Date(user.joinDate).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="p-4 text-gray-300">
                    {new Date(user.lastActive).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleUserStatus(user.id)}
                        className={`px-3 py-1 rounded-lg text-sm transition-colors whitespace-nowrap ${
                          user.status === 'Ativo'
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-green-600 hover:bg-green-700 text-white'
                        }`}
                      >
                        {user.status === 'Ativo' ? 'Suspender' : 'Ativar'}
                      </button>
                      <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors whitespace-nowrap">
                        Editar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-8">
          <i className="ri-user-search-line text-4xl text-gray-400 mb-2"></i>
          <p className="text-gray-400">Nenhum usuário encontrado com os filtros aplicados.</p>
        </div>
      )}
    </div>
  );
}