import React, { useState, useEffect } from 'react';
import { backend } from '../services/mockBackend';
import { User, AuditLog, ContentItem } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, BookOpen, DollarSign, Activity, AlertTriangle } from 'lucide-react';

export const AdminDashboard = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [webhookEmail, setWebhookEmail] = useState('');
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    backend.getUsers().then(setUsers);
    backend.getAuditLogs().then(setLogs);
  };

  const handleWebhookSim = async (type: 'APPROVED' | 'CANCELED') => {
    if (!webhookEmail) return;
    try {
      await backend.simulateHotmartWebhook(webhookEmail, type);
      setWebhookStatus('success');
      loadData();
      setTimeout(() => setWebhookStatus('idle'), 3000);
    } catch (e) {
      setWebhookStatus('error');
    }
  };

  const activeUsers = users.filter(u => u.subscriptionStatus === 'ACTIVE').length;
  const suspendedUsers = users.filter(u => u.subscriptionStatus === 'SUSPENDED' || u.subscriptionStatus === 'PAST_DUE').length;

  const data = [
    { name: 'Activos', value: activeUsers },
    { name: 'Suspendidos', value: suspendedUsers },
    { name: 'Total', value: users.length },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Panel de Administración</h1>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
          <div className="p-3 bg-green-100 text-green-600 rounded-full mr-4"><Users size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Usuarios Activos</p>
            <h3 className="text-2xl font-bold">{activeUsers}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
          <div className="p-3 bg-red-100 text-red-600 rounded-full mr-4"><AlertTriangle size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Suspendidos</p>
            <h3 className="text-2xl font-bold">{suspendedUsers}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full mr-4"><BookOpen size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Contenidos</p>
            <h3 className="text-2xl font-bold">6</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
           <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full mr-4"><DollarSign size={24} /></div>
           <div>
             <p className="text-sm text-gray-500">Ingresos (Est.)</p>
             <h3 className="text-2xl font-bold">${activeUsers * 9.99}</h3>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Users Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4">Estado de Suscripciones</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#6CBF4B" barSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hotmart Simulator */}
        <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-dashed border-orange-200">
           <div className="flex items-center mb-4">
              <Activity className="text-orange-500 mr-2" />
              <h3 className="font-bold text-gray-700">Simulador de Webhook Hotmart</h3>
           </div>
           <p className="text-sm text-gray-500 mb-4">
             En producción, esto ocurre automáticamente cuando Hotmart envía un POST al endpoint <code>/api/webhooks/hotmart</code>.
           </p>
           
           <div className="space-y-4">
             <input 
               type="email" 
               placeholder="Email del usuario (ej: cliente@gmail.com)" 
               className="w-full border p-2 rounded"
               value={webhookEmail}
               onChange={(e) => setWebhookEmail(e.target.value)}
             />
             <div className="flex space-x-2">
               <button 
                 onClick={() => handleWebhookSim('APPROVED')}
                 className="flex-1 bg-green-500 text-white py-2 rounded font-bold hover:bg-green-600"
               >
                 Simular PAGO APROBADO
               </button>
               <button 
                 onClick={() => handleWebhookSim('CANCELED')}
                 className="flex-1 bg-red-500 text-white py-2 rounded font-bold hover:bg-red-600"
               >
                 Simular CANCELACIÓN/IMPAGO
               </button>
             </div>
             {webhookStatus === 'success' && <p className="text-green-600 text-sm font-bold text-center">Webhook procesado correctamente.</p>}
           </div>
        </div>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
        <div className="px-6 py-4 border-b">
          <h3 className="font-bold text-gray-700">Gestión de Usuarios (RBAC)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase">
              <tr>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Rol</th>
                <th className="px-6 py-3">Status Hotmart</th>
                <th className="px-6 py-3">Próximo Cobro</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {users.map(u => (
                <tr key={u.id}>
                  <td className="px-6 py-4 font-medium">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' :
                      u.role === 'MANAGER' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                    }`}>{u.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      u.subscriptionStatus === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>{u.subscriptionStatus}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{u.nextChargeDate || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

       {/* Audit Logs */}
       <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="font-bold text-gray-700">Auditoría de Seguridad</h3>
        </div>
        <div className="overflow-x-auto max-h-60 overflow-y-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-gray-800 text-gray-200">
              <tr>
                <th className="px-4 py-2">Timestamp</th>
                <th className="px-4 py-2">Actor</th>
                <th className="px-4 py-2">Acción</th>
                <th className="px-4 py-2">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700 bg-gray-900 text-gray-300">
              {logs.map(log => (
                <tr key={log.id}>
                  <td className="px-4 py-2">{new Date(log.timestamp).toLocaleString()}</td>
                  <td className="px-4 py-2 text-yellow-400">{log.actorEmail}</td>
                  <td className="px-4 py-2 font-bold">{log.action}</td>
                  <td className="px-4 py-2">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
