
'use client';

import { useState } from 'react';

interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  limitations: string[];
  isPopular: boolean;
  paymentUrl: string;
  isActive: boolean;
}

export default function PlansManagement() {
  const [plans, setPlans] = useState<Plan[]>([
    {
      id: 'free',
      name: 'Gratuito',
      price: 'R$ 0',
      period: '/mês',
      features: [
        'Acesso aos canais de TV ao vivo',
        'Qualidade HD',
        'Sem anúncios nos canais',
        'Suporte por email'
      ],
      limitations: [
        'Sem acesso a filmes',
        'Sem acesso a séries',
        'Sem acesso a novelas'
      ],
      isPopular: false,
      paymentUrl: '',
      isActive: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 'R$ 29,90',
      period: '/mês',
      features: [
        'Tudo do plano gratuito',
        'Acesso completo a filmes',
        'Acesso completo a séries',
        'Acesso completo a novelas',
        'Download para assistir offline',
        'Múltiplas telas simultâneas',
        'Qualidade 4K Ultra HD',
        'Suporte prioritário 24/7'
      ],
      limitations: [],
      isPopular: true,
      paymentUrl: 'https://checkout.stripe.com/premium-plan',
      isActive: true
    }
  ]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    period: '/mês',
    features: [''],
    limitations: [''],
    isPopular: false,
    paymentUrl: '',
    isActive: true
  });

  const handleEditPlan = (plan: Plan) => {
    setEditingPlan(plan);
    setFormData({
      name: plan.name,
      price: plan.price,
      period: plan.period,
      features: [...plan.features],
      limitations: [...plan.limitations],
      isPopular: plan.isPopular,
      paymentUrl: plan.paymentUrl,
      isActive: plan.isActive
    });
    setShowEditModal(true);
  };

  const handleSavePlan = () => {
    if (editingPlan) {
      setPlans(plans.map(plan =>
        plan.id === editingPlan.id
          ? {
              ...plan,
              name: formData.name,
              price: formData.price,
              period: formData.period,
              features: formData.features.filter(f => f.trim() !== ''),
              limitations: formData.limitations.filter(l => l.trim() !== ''),
              isPopular: formData.isPopular,
              paymentUrl: formData.paymentUrl,
              isActive: formData.isActive
            }
          : plan
      ));
    }
    setShowEditModal(false);
    setEditingPlan(null);
  };

  const addFeature = () => {
    setFormData(prev => ({
      ...prev,
      features: [...prev.features, '']
    }));
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const removeFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const addLimitation = () => {
    setFormData(prev => ({
      ...prev,
      limitations: [...prev.limitations, '']
    }));
  };

  const updateLimitation = (index: number, value: string) => {
    const newLimitations = [...formData.limitations];
    newLimitations[index] = value;
    setFormData(prev => ({ ...prev, limitations: newLimitations }));
  };

  const removeLimitation = (index: number) => {
    setFormData(prev => ({
      ...prev,
      limitations: prev.limitations.filter((_, i) => i !== index)
    }));
  };

  const togglePlanStatus = (planId: string) => {
    setPlans(plans.map(plan =>
      plan.id === planId ? { ...plan, isActive: !plan.isActive } : plan
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Gerenciamento de Planos</h2>
        <div className="flex items-center space-x-2 text-sm text-purple-300">
          <i className="ri-information-line"></i>
          <span>Configure preços, recursos e links de pagamento</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white/5 rounded-2xl p-6 border transition-all ${
              plan.isPopular 
                ? 'border-purple-400 shadow-lg shadow-purple-500/10' 
                : 'border-white/10'
            } ${!plan.isActive ? 'opacity-60' : ''}`}
          >
            {plan.isPopular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-xs font-medium">
                  Mais Popular
                </div>
              </div>
            )}

            {!plan.isActive && (
              <div className="absolute -top-3 right-4">
                <div className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  Inativo
                </div>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center mb-2">
                <span className="text-3xl font-bold text-white">{plan.price}</span>
                <span className="text-purple-200 ml-1">{plan.period}</span>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-purple-200 mb-3">Recursos incluídos:</h4>
              <ul className="space-y-2">
                {plan.features.slice(0, 5).map((feature, index) => (
                  <li key={index} className="flex items-start text-sm">
                    <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <i className="ri-check-line text-white text-xs"></i>
                    </div>
                    <span className="text-purple-100">{feature}</span>
                  </li>
                ))}
                {plan.features.length > 5 && (
                  <li className="text-sm text-purple-300 ml-7">
                    +{plan.features.length - 5} recursos adicionais
                  </li>
                )}
              </ul>
            </div>

            {/* Limitations */}
            {plan.limitations.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-medium text-purple-200 mb-3">Limitações:</h4>
                <ul className="space-y-2">
                  {plan.limitations.slice(0, 3).map((limitation, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <i className="ri-close-line text-white text-xs"></i>
                      </div>
                      <span className="text-red-200">{limitation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Payment URL */}
            {plan.paymentUrl && (
              <div className="mb-6 p-3 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-center text-sm text-purple-200 mb-1">
                  <i className="ri-link mr-2"></i>
                  <span>URL de Pagamento:</span>
                </div>
                <p className="text-xs text-purple-300 break-all">{plan.paymentUrl}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-2">
              <button
                onClick={() => handleEditPlan(plan)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors text-sm whitespace-nowrap"
              >
                <i className="ri-edit-line mr-1"></i>
                Editar
              </button>
              <button
                onClick={() => togglePlanStatus(plan.id)}
                className={`flex-1 py-2 rounded-lg transition-colors text-sm whitespace-nowrap ${
                  plan.isActive
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {plan.isActive ? 'Desativar' : 'Ativar'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Gateway de Pagamento Info */}
      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white flex items-center mb-4">
          <i className="ri-bank-card-line mr-2"></i>
          Gateway de Pagamento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <i className="ri-bank-line text-2xl text-blue-400 mb-2 block"></i>
            <h4 className="font-medium text-white mb-1">Stripe</h4>
            <p className="text-blue-200">Pagamentos internacionais e cartões</p>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <i className="ri-smartphone-line text-2xl text-green-400 mb-2 block"></i>
            <h4 className="font-medium text-white mb-1">PIX</h4>
            <p className="text-green-200">Pagamento instantâneo brasileiro</p>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <i className="ri-bank-card-2-line text-2xl text-yellow-400 mb-2 block"></i>
            <h4 className="font-medium text-white mb-1">PagSeguro</h4>
            <p className="text-yellow-200">Gateway nacional completo</p>
          </div>
        </div>
      </div>

      {/* Edit Plan Modal */}
      {showEditModal && editingPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-purple-900 rounded-2xl p-6 w-full max-w-2xl border border-white/20 my-8">
            <h3 className="text-xl font-bold text-white mb-6">Editar Plano: {editingPlan.name}</h3>
            
            <div className="space-y-6 max-h-96 overflow-y-auto">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Nome do Plano</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 text-sm"
                    placeholder="Ex: Premium"
                  />
                </div>
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Preço</label>
                  <input
                    type="text"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 text-sm"
                    placeholder="R$ 29,90"
                  />
                </div>
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Período</label>
                  <select
                    value={formData.period}
                    onChange={(e) => setFormData({...formData, period: e.target.value})}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm pr-8 appearance-none"
                  >
                    <option value="/mês">/mês</option>
                    <option value="/ano">/ano</option>
                    <option value="/semana">/semana</option>
                  </select>
                </div>
              </div>

              {/* Settings */}
              <div className="flex items-center space-x-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isPopular}
                    onChange={(e) => setFormData({...formData, isPopular: e.target.checked})}
                    className="rounded border-gray-300 text-purple-600 focus:ring-purple-500 mr-2"
                  />
                  <span className="text-white text-sm">Marcar como popular</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                    className="rounded border-gray-300 text-purple-600 focus:ring-purple-500 mr-2"
                  />
                  <span className="text-white text-sm">Plano ativo</span>
                </label>
              </div>

              {/* Payment URL */}
              <div>
                <label className="text-white text-sm font-medium block mb-2">
                  URL de Pagamento
                  <span className="text-purple-300 ml-1">(Gateway externo)</span>
                </label>
                <input
                  type="url"
                  value={formData.paymentUrl}
                  onChange={(e) => setFormData({...formData, paymentUrl: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 text-sm"
                  placeholder="https://checkout.stripe.com/seu-plano"
                />
                <p className="text-xs text-purple-300 mt-1">
                  Link para a página de pagamento (Stripe, PagSeguro, etc.)
                </p>
              </div>

              {/* Features */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-white text-sm font-medium">Recursos Incluídos</label>
                  <button
                    onClick={addFeature}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs whitespace-nowrap"
                  >
                    <i className="ri-add-line mr-1"></i>
                    Adicionar
                  </button>
                </div>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {formData.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        className="flex-1 bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder-gray-400 text-sm"
                        placeholder="Descreva o recurso..."
                      />
                      <button
                        onClick={() => removeFeature(index)}
                        className="w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded flex items-center justify-center"
                      >
                        <i className="ri-close-line text-sm"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Limitations */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-white text-sm font-medium">Limitações</label>
                  <button
                    onClick={addLimitation}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs whitespace-nowrap"
                  >
                    <i className="ri-add-line mr-1"></i>
                    Adicionar
                  </button>
                </div>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {formData.limitations.map((limitation, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={limitation}
                        onChange={(e) => updateLimitation(index, e.target.value)}
                        className="flex-1 bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder-gray-400 text-sm"
                        placeholder="Descreva a limitação..."
                      />
                      <button
                        onClick={() => removeLimitation(index)}
                        className="w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded flex items-center justify-center"
                      >
                        <i className="ri-close-line text-sm"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6 pt-4 border-t border-white/10">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Cancelar
              </button>
              <button
                onClick={handleSavePlan}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Salvar Alterações
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
