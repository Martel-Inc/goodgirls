
import React, { useState } from 'react';
import { Clock, CheckCircle, Truck, DollarSign, MapPin, Search, AlertCircle, Navigation, Activity, X } from 'lucide-react';
import { ServiceStatus } from '../types';

const OperationsDashboard: React.FC = () => {
  const [activeRequests, setActiveRequests] = useState([
    { id: 'RQ-101', model: 'Sofia', client: 'John D.', status: ServiceStatus.WAITING_AVAILABILITY, time: '14:20' },
    { id: 'RQ-102', model: 'Valentina', client: 'Alice S.', status: ServiceStatus.PENDING_PAYMENT, time: '14:15', amount: 1800 },
    { id: 'RQ-103', model: 'Elena', client: 'Carlos V.', status: ServiceStatus.WAITING_TRANSPORT, time: '13:45' },
    { id: 'RQ-104', model: 'Camila', client: 'Ramiro', status: ServiceStatus.MODEL_EN_ROUTE, time: '14:00' },
  ]);

  const updateStatus = (id: string, newStatus: ServiceStatus) => {
    setActiveRequests(activeRequests.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center bg-white p-10 rounded-[48px] shadow-2xl border-b-[12px] border-blue-600 animate-in slide-in-from-top-4 duration-500">
        <div className="flex items-center space-x-6 mb-4 md:mb-0">
          <div className="bg-blue-600 p-5 rounded-[24px] text-white shadow-xl shadow-blue-500/20"><Activity size={40} /></div>
          <div>
            <h2 className="text-4xl font-montserrat font-black text-blue-900 tracking-tighter leading-none">OPERACIONES</h2>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mt-3">Validación de Pagos y Traslados</p>
          </div>
        </div>
        <div className="flex space-x-4">
           <div className="bg-blue-50 px-8 py-5 rounded-[28px] border-2 border-blue-100 flex flex-col items-center">
              <span className="text-4xl font-black text-blue-600 leading-none">{activeRequests.length}</span>
              <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest mt-1">SERVICIOS ACTIVOS</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Step 1: Availability Check */}
        <div className="space-y-6">
          <h3 className="font-black text-gray-400 text-[10px] uppercase tracking-[0.3em] flex items-center gap-2 mb-6 bg-white p-4 rounded-2xl shadow-sm">
            <Search size={16} /> 1. Disponibilidad Modelo
          </h3>
          {activeRequests.filter(r => r.status === ServiceStatus.WAITING_AVAILABILITY).map(req => (
            <div key={req.id} className="bg-white p-8 rounded-[32px] border-4 border-gray-100 shadow-xl animate-in zoom-in-95 duration-300">
              <div className="flex justify-between mb-4">
                <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase">{req.id}</span>
                <span className="text-[9px] text-gray-400 font-black uppercase">{req.time}</span>
              </div>
              <p className="text-xs font-bold text-gray-500 mb-6 leading-relaxed">
                Esperando que <span className="text-pink-600 font-black uppercase">{req.model}</span> acepte la solicitud en su app.
              </p>
              <div className="flex gap-2">
                 <button onClick={() => updateStatus(req.id, ServiceStatus.PENDING_PAYMENT)} className="flex-1 py-4 bg-purple-600 text-white text-[10px] font-black rounded-2xl shadow-lg hover:bg-purple-700 uppercase tracking-widest">MODELO ACEPTÓ</button>
                 <button className="p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all"><X size={18}/></button>
              </div>
            </div>
          ))}
        </div>

        {/* Step 2: Payment Validation */}
        <div className="space-y-6">
          <h3 className="font-black text-gray-400 text-[10px] uppercase tracking-[0.3em] flex items-center gap-2 mb-6 bg-white p-4 rounded-2xl shadow-sm">
            <DollarSign size={16} /> 2. Validación de Pago
          </h3>
          {activeRequests.filter(r => r.status === ServiceStatus.PENDING_PAYMENT).map(req => (
            <div key={req.id} className="bg-white p-8 rounded-[32px] border-4 border-orange-100 shadow-xl">
              <div className="flex justify-between mb-4">
                <span className="bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase">{req.id}</span>
                <span className="text-sm font-black text-orange-600">${req.amount}</span>
              </div>
              <p className="text-[10px] font-bold text-gray-400 mb-6 uppercase">Validar comprobante de <span className="text-purple-900 font-black">{req.client}</span></p>
              <div className="bg-gray-50 aspect-square rounded-3xl border-4 border-dashed border-gray-200 flex items-center justify-center mb-6 cursor-pointer hover:bg-gray-100 transition-colors">
                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Ver Comprobante</span>
              </div>
              <button 
                onClick={() => updateStatus(req.id, ServiceStatus.WAITING_TRANSPORT)}
                className="w-full py-4 bg-orange-600 text-white text-[10px] font-black rounded-2xl shadow-lg hover:bg-orange-700 uppercase tracking-widest"
              >
                PAGO VALIDADO OK
              </button>
            </div>
          ))}
        </div>

        {/* Step 3: Transport Logistics */}
        <div className="space-y-6">
          <h3 className="font-black text-gray-400 text-[10px] uppercase tracking-[0.3em] flex items-center gap-2 mb-6 bg-white p-4 rounded-2xl shadow-sm">
            <Truck size={16} /> 3. Asignación Traslado
          </h3>
          {activeRequests.filter(r => r.status === ServiceStatus.WAITING_TRANSPORT).map(req => (
            <div key={req.id} className="bg-white p-8 rounded-[32px] border-4 border-blue-100 shadow-xl">
              <div className="flex justify-between mb-4">
                <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase">{req.id}</span>
              </div>
              <p className="text-[10px] font-bold text-gray-400 mb-6 uppercase leading-tight">Coordinar recogida de <span className="font-black text-purple-900">{req.model}</span></p>
              <div className="space-y-3">
                <input className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-[10px] font-black outline-none focus:border-blue-500 uppercase" placeholder="VEHÍCULO Y PLACAS" />
                <button 
                  onClick={() => updateStatus(req.id, ServiceStatus.MODEL_EN_ROUTE)}
                  className="w-full py-4 bg-blue-600 text-white text-[10px] font-black rounded-xl shadow-lg hover:bg-blue-700 uppercase tracking-widest"
                >
                  TRASLADO ASIGNADO
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Step 4: Live Monitoring */}
        <div className="space-y-6">
          <h3 className="font-black text-gray-400 text-[10px] uppercase tracking-[0.3em] flex items-center gap-2 mb-6 bg-white p-4 rounded-2xl shadow-sm">
            <MapPin size={16} /> 4. Monitoreo y Arribo
          </h3>
          {activeRequests.filter(r => r.status === ServiceStatus.MODEL_EN_ROUTE).map(req => (
            <div key={req.id} className="bg-white p-8 rounded-[32px] border-8 border-green-500 shadow-2xl animate-pulse">
              <div className="flex justify-between items-start mb-6">
                <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">ACTIVO</span>
                <Navigation size={20} className="text-green-600" />
              </div>
              
              <div className="bg-gray-100 h-24 rounded-2xl mb-6 relative overflow-hidden flex items-center justify-center border-2 border-gray-200">
                 <span className="text-[8px] font-black text-gray-400 uppercase z-10 tracking-[0.3em]">LOCALIZACIÓN EN VIVO</span>
              </div>

              <button 
                onClick={() => updateStatus(req.id, ServiceStatus.COMPLETED)}
                className="w-full py-5 bg-green-600 text-white text-[11px] font-black rounded-2xl shadow-xl uppercase tracking-widest"
              >
                CONFIRMAR ARRIBO OK
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {/* Policy Reminder */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-purple-900 px-10 py-5 rounded-full shadow-[0_20px_50px_rgba(234,179,8,0.4)] flex items-center space-x-4 border-4 border-white z-[100]">
         <AlertCircle size={24} className="animate-bounce" />
         <span className="text-[11px] font-black uppercase tracking-[0.2em] leading-none">NO PERMITIR DESCENSO SIN COBRO DEL 100%</span>
      </div>
    </div>
  );
};

export default OperationsDashboard;
