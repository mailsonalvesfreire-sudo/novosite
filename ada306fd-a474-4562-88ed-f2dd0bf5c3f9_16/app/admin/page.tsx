
'use client';

import { useState } from 'react';
import AdminHeader from '../../components/admin/AdminHeader';
import Analytics from '../../components/admin/Analytics';
import ChannelManagement from '../../components/admin/ChannelManagement';
import ContentManagement from '../../components/admin/ContentManagement';
import UserManagement from '../../components/admin/UserManagement';
import ScheduleManagement from '../../components/admin/ScheduleManagement';
import LogoManagement from '../../components/admin/LogoManagement';
import BrandManagement from '../../components/admin/BrandManagement';
import PlansManagement from '../../components/admin/PlansManagement';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('analytics');

  const tabs = [
    { id: 'analytics', name: 'Analytics', icon: 'ri-bar-chart-line' },
    { id: 'channels', name: 'Canais', icon: 'ri-tv-line' },
    { id: 'content', name: 'Conteúdo', icon: 'ri-movie-line' },
    { id: 'schedule', name: 'Programação', icon: 'ri-calendar-line' },
    { id: 'users', name: 'Usuários', icon: 'ri-user-line' },
    { id: 'plans', name: 'Planos', icon: 'ri-vip-crown-line' },
    { id: 'logo', name: 'Logo Player', icon: 'ri-image-line' },
    { id: 'brand', name: 'Marca', icon: 'ri-palette-line' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'analytics':
        return <Analytics />;
      case 'channels':
        return <ChannelManagement />;
      case 'content':
        return <ContentManagement />;
      case 'schedule':
        return <ScheduleManagement />;
      case 'users':
        return <UserManagement />;
      case 'plans':
        return <PlansManagement />;
      case 'logo':
        return <LogoManagement />;
      case 'brand':
        return <BrandManagement />;
      default:
        return <Analytics />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      <AdminHeader />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Painel Administrativo</h1>
          <p className="text-purple-200">Gerencie sua plataforma de streaming</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-2 mb-8 border border-white/20">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-purple-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <i className={`${tab.icon} mr-2`}></i>
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
