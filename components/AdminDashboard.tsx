
import React, { useState, useRef } from 'react';
import { 
  Users, DollarSign, Search, Shield, Eye, Power, Clock, 
  Settings, Camera, Filter, X, Video, Plus
} from 'lucide-react';
import { Model, User, ServiceRequest, ServiceStatus, UserRole } from '../types';
import { AVAILABLE_SERVICES, MOCK_CATALOG_MODELS, MANDATORY_PHOTOS, OPTIONAL_PHOTOS } from '../constants';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'SERVICES' | 'MODELS' | 'CLIENTS' | 'CONFIG' | 'MONITORING'>('SERVICES');
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [showModelModal, setShowModelModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  
  const replacePhotoInputRef = useRef<HTMLInputElement>(null);
  const [replacingPhotoIndex, setReplacingPhotoIndex] = useState<number | null>(null);

  const [modelsList, setModelsList] = useState<Model[]>(MOCK_CATALOG_MODELS);

  const [servicesHistory] = useState<ServiceRequest[]>([
    { id: 'SR-9901', clientId: 'c1', clientName: 'Ricardo Mendez', modelId: 'model-1', modelName: 'Sofia', status: ServiceStatus.COMPLETED, date: '2023-10-25 14:00', totalCost: 3000, location: { lat: 0, lng: 0, address: 'Hotel St. Regis, Reforma' }, extraServices: ['Servicio Sexual (Único)'] },
    { id: 'SR-9902', clientId: 'c2', clientName: 'Juan Perez', modelId: 'model-2', modelName: 'Valentina', status: ServiceStatus.MODEL_EN_ROUTE, date: '2023-10-26 10:00', totalCost: 1800, location: { lat: 0, lng: 0, address: 'Residencial Condesa, Av. Michoacan' }, extraServices: ['Cena Romántica'] },
  ]);

  const toggleModelStatus = (id: string) => {
    setModelsList(modelsList.map(m => m.id === id ? { ...m, isActive: !m.isActive } : m));
  };

  const handleReplacePhoto = (index: number) => {
    setReplacingPhotoIndex(index);
    replacePhotoInputRef.current?.click();
  };

  const onPhotoFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedModel && replacingPhotoIndex !== null) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newPhotos = [...selectedModel.photos];
        newPhotos[replacingPhotoIndex] = reader.result as string;
        setSelectedModel({ ...selectedModel, photos: newPhotos });
        setModelsList(modelsList.map(m => m.id === selectedModel.id ? { ...m, photos: newPhotos } : m));
        setReplacingPhotoIndex(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredServices = statusFilter === 'ALL' 
    ? servicesHistory 
    : servicesHistory.filter(s => s.status === statusFilter);

  return (
    <div className="space-y-6 pb-20 max-w-[1600px] mx-auto">
      <input type="file" accept="image/*" className="hidden" ref={replacePhotoInputRef} onChange={onPhotoFileSelected} />

      <div className="bg-white p-6 rounded-[32px] shadow-2xl border-4 border-purple-100 flex flex-wrap gap-4 justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-purple-600 p-3 rounded-2xl text-white shadow-lg"><Shield size={24} /></div>
          <div>
            <h2 className="text-xl font-montserrat font-black text-purple-900 uppercase tracking-tighter leading-none">MARTEL ADMIN COMMAND</h2>
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Gestión Central de la Agencia</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 bg-gray-50 p-2 rounded-2xl border-2 border-gray-100">
           {['SERVICES', 'MODELS', 'CLIENTS', 'CONFIG'].map(tab => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === tab ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white'}`}
             >
               {tab}
             </button>
           ))}
        </div>
      </div>

      {activeTab === 'SERVICES' && (
        <div className="bg-white rounded-[40px] shadow-2xl border-4 border-gray-50 overflow-hidden">
           <div className="p-8 border-b border-gray-100 flex justify-between items-center flex-wrap gap-4">
              <h3 className="font-black text-purple-900 uppercase text-sm tracking-widest">Monitor de Servicios</h3>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-gray-50 text-[10px] font-black px-4 py-2 rounded-xl outline-none border">
                <option value="ALL">TODOS LOS ESTADOS</option>
                <option value={ServiceStatus.COMPLETED}>COMPLETADOS</option>
              </select>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <tr><th className="px-8 py-5">ID</th><th className="px-8 py-5">Socio</th><th className="px-8 py-5">Modelo</th><th className="px-8 py-5">Monto</th><th className="px-8 py-5">Estado</th></tr>
                 </thead>
                 <tbody className="text-[11px] font-bold text-gray-600">
                    {filteredServices.map(req => (
                      <tr key={req.id} className="border-b border-gray-50 hover:bg-purple-50 transition-colors">
                         <td className="px-8 py-6">{req.id}</td><td className="px-8 py-6">{req.clientName}</td><td className="px-8 py-6 text-pink-600">{req.modelName}</td><td className="px-8 py-6">${req.totalCost}</td><td className="px-8 py-6"><span className="bg-green-100 text-green-600 px-3 py-1 rounded-full">{req.status}</span></td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      )}

      {activeTab === 'MODELS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {modelsList.map(model => (
             <div key={model.id} className={`bg-white rounded-[32px] overflow-hidden shadow-xl border-4 ${model.isActive ? 'border-gray-50' : 'border-red-200'}`}>
                <div className="h-56 overflow-hidden relative">
                   <img src={model.photos[0]} className="w-full h-full object-cover" />
                   <button onClick={() => toggleModelStatus(model.id)} className={`absolute top-4 right-4 p-3 rounded-2xl shadow-xl ${model.isActive ? 'bg-white text-green-600' : 'bg-red-600 text-white'}`}><Power size={18}/></button>
                </div>
                <div className="p-6 flex justify-between items-center">
                   <div>
                      <h4 className="font-black text-purple-900 uppercase text-lg">{model.name}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase">{model.city}</p>
                   </div>
                   <button onClick={() => { setSelectedModel(model); setShowModelModal(true); }} className="bg-gray-100 p-3 rounded-xl hover:bg-purple-600 hover:text-white transition-all"><Eye size={16}/></button>
                </div>
             </div>
           ))}
        </div>
      )}

      {showModelModal && selectedModel && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[200] flex items-center justify-center p-4">
           <div className="bg-white w-full max-w-6xl max-h-[95vh] rounded-[48px] shadow-2xl overflow-hidden flex flex-col">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                 <div className="flex items-center gap-4">
                    <div className="bg-pink-600 p-3 rounded-2xl text-white"><Camera size={24}/></div>
                    <h3 className="text-2xl font-black text-purple-900 uppercase tracking-tighter">Expediente: {selectedModel.name}</h3>
                 </div>
                 <button onClick={() => setShowModelModal(false)} className="p-4 bg-white rounded-full shadow-lg hover:text-red-600"><X size={24}/></button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                 <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6">Fotos del Perfil (10 Espacios)</h4>
                 <div className="grid grid-cols-5 md:grid-cols-10 gap-3 mb-10">
                    {Array.from({length: 10}).map((_, i) => (
                      <div key={i} className="aspect-[3/4] rounded-2xl overflow-hidden border-2 border-gray-100 shadow-md group relative cursor-pointer" onClick={() => handleReplacePhoto(i)}>
                         <img src={selectedModel.photos[i] || 'https://via.placeholder.com/400x500?text=SLOT'} className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center p-2 text-center">
                            <span className="text-[8px] font-black text-white uppercase">{i < 5 ? 'OBLIGATORIA' : 'OPCIONAL'}</span>
                         </div>
                      </div>
                    ))}
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-6">
                       <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Video Verificación</h4>
                       <video src="https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-33513-preview.mp4" controls className="w-full rounded-3xl shadow-xl aspect-video object-cover" />
                    </div>
                    <div className="space-y-8">
                       <div><label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3">Biografía</label><textarea rows={5} readOnly className="w-full p-6 bg-gray-50 rounded-[32px] border-2 border-gray-100 font-bold text-xs" value={selectedModel.description} /></div>
                       <div className="grid grid-cols-2 gap-6">
                          <div><label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3">Costo Servicio</label><div className="p-5 bg-purple-50 rounded-2xl font-black text-purple-900 text-xl">${selectedModel.price}</div></div>
                          <div className="flex flex-col justify-end"><button onClick={() => toggleModelStatus(selectedModel.id)} className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase shadow-md ${selectedModel.isActive ? 'bg-red-600 text-white' : 'bg-green-500 text-white'}`}>{selectedModel.isActive ? 'SUSPENDER' : 'ACTIVAR'}</button></div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
