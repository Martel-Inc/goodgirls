
import React, { useState, useRef } from 'react';
import { User } from '../types';
import { 
  CreditCard, History, MessageSquare, MapPin, TrendingUp, 
  Camera, CheckCircle, AlertTriangle, Settings, DollarSign, Plus,
  Power, Video, Calendar, Eye, Share2, StopCircle, X
} from 'lucide-react';

interface ModelDashboardProps {
  user: User;
}

const ModelDashboard: React.FC<ModelDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'HOME' | 'CHAT' | 'EARNINGS' | 'PROFILE'>('HOME');
  const [isAvailable, setIsAvailable] = useState(true);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [showRecorder, setShowRecorder] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const videoInputRef = useRef<HTMLInputElement>(null);
  const videoPreviewRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoPreviewRef.current) {
        videoPreviewRef.current.srcObject = stream;
      }
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/mp4' });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        stream.getTracks().forEach(track => track.stop());
        setIsRecording(false);
        setShowRecorder(false);
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      alert("Error: " + err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
  };

  return (
    <div className="space-y-6 pb-20 max-w-[1200px] mx-auto">
      {/* HEADER DE BIENVENIDA */}
      <div className="bg-gradient-to-br from-purple-900 via-pink-600 to-purple-800 p-10 rounded-[48px] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="flex items-center space-x-6">
             <div className="w-24 h-24 bg-white rounded-[32px] p-1 shadow-2xl relative overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200" className="w-full h-full object-cover rounded-[28px]" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                   <Camera size={24} className="text-white" />
                </div>
             </div>
             <div>
                <h2 className="text-4xl font-montserrat font-black uppercase tracking-tighter leading-none">{user.name}</h2>
                <div className="flex items-center space-x-2 mt-3">
                   <span className="bg-white/20 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">ID: {user.id}</span>
                   <span className="bg-yellow-400 text-purple-900 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">VERIFICADA</span>
                </div>
             </div>
          </div>
          
          <div className="flex items-center space-x-4 bg-black/20 p-6 rounded-[32px] border border-white/10 backdrop-blur-md">
             <div>
                <p className="text-[9px] font-black opacity-60 uppercase tracking-widest mb-1">MI DISPONIBILIDAD</p>
                <p className={`text-sm font-black uppercase ${isAvailable ? 'text-green-400' : 'text-red-400'}`}>
                   {isAvailable ? 'RECIBIENDO CITAS' : 'MODO DESCANSO'}
                </p>
             </div>
             <button onClick={() => setIsAvailable(!isAvailable)} className={`p-5 rounded-2xl shadow-xl transition-all active:scale-90 ${isAvailable ? 'bg-green-500 text-white shadow-green-500/30' : 'bg-red-500 text-white shadow-red-500/30'}`}>
                <Power size={24} />
             </button>
          </div>
        </div>
      </div>

      <div className="flex space-x-2 bg-white p-2 rounded-3xl shadow-xl border-4 border-purple-50 max-w-lg mx-auto overflow-hidden">
         {['HOME', 'CHAT', 'EARNINGS', 'PROFILE'].map(tab => (
           <button key={tab} onClick={() => setActiveTab(tab as any)} className={`flex-1 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-purple-600 text-white shadow-xl scale-105' : 'text-gray-400 hover:bg-gray-50'}`}>
             {tab}
           </button>
         ))}
      </div>

      {activeTab === 'HOME' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
           {/* TRACKER DE VIDEO SEMANAL CON GRABACIÓN */}
           <div className={`p-8 rounded-[40px] shadow-xl border-4 flex flex-col justify-between ${videoUrl ? 'bg-white border-green-50' : 'bg-red-50 border-red-200'}`}>
              <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={handleVideoUpload} />
              <div>
                 <div className="flex justify-between items-start mb-6">
                    <h3 className={`font-black uppercase text-xs tracking-widest flex items-center gap-2 ${videoUrl ? 'text-gray-900' : 'text-red-700'}`}>
                      <Video size={18} /> VIDEO DE LA SEMANA
                    </h3>
                    <span className={`text-[8px] font-black px-3 py-1 rounded-full uppercase ${videoUrl ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                       {videoUrl ? 'AL DÍA' : 'PENDIENTE'}
                    </span>
                 </div>
                 <p className="text-[10px] font-bold text-gray-500 uppercase leading-relaxed mb-8">
                    {videoUrl ? 'Video actualizado correctamente.' : 'Debes subir o grabar un video semanal para mantener tu perfil activo.'}
                 </p>
                 {videoUrl && <video src={videoUrl} className="w-full h-32 rounded-xl mb-6 object-cover" controls />}
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => setShowRecorder(true)} className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg transition-all flex items-center justify-center gap-2 ${videoUrl ? 'bg-purple-100 text-purple-600' : 'bg-red-600 text-white hover:scale-[1.02]'}`}>
                  <Camera size={14} /> GRABAR EN VIVO
                </button>
                <button onClick={() => videoInputRef.current?.click()} className="w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest bg-gray-50 text-gray-400 border-2 border-dashed border-gray-200 hover:bg-white transition-all">
                  ELEGIR DE GALERÍA
                </button>
              </div>
           </div>

           {/* ESTADO OPERATIVO */}
           <div className="bg-white p-8 rounded-[40px] shadow-xl border-4 border-blue-50">
             <h3 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-6 flex items-center gap-2"><MapPin size={18} className="text-blue-600" /> LOGÍSTICA MARTEL</h3>
             <div className="space-y-4">
               <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-100">
                  <p className="text-[9px] font-black text-blue-400 uppercase mb-1">UBICACIÓN ACTUAL</p>
                  <p className="text-xs font-black text-blue-900">VERIFICANDO GPS...</p>
               </div>
               <button className="w-full py-5 bg-green-500 text-white font-black text-xs rounded-[24px] shadow-xl uppercase tracking-widest hover:bg-green-600 transition-all">CONFIRMAR ARRIBO AL SITIO</button>
             </div>
           </div>

           {/* PANEL DE INGRESOS RÁPIDOS */}
           <div className="bg-white p-8 rounded-[40px] shadow-xl border-4 border-purple-50">
              <h3 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-6 flex items-center gap-2"><TrendingUp size={18} className="text-purple-600" /> METAS DEL DÍA</h3>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between mb-2">
                       <span className="text-[10px] font-black text-gray-400 uppercase">PROGRESO DIARIO</span>
                       <span className="text-[10px] font-black text-purple-600 uppercase">40%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                       <div className="h-full bg-purple-600 rounded-full" style={{width: '40%'}}></div>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-2xl text-center">
                       <p className="text-[8px] font-black text-gray-400 uppercase mb-1">SERVICIOS</p>
                       <p className="text-lg font-black text-gray-900">3/8</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-2xl text-center">
                       <p className="text-[8px] font-black text-gray-400 uppercase mb-1">PROX. COBRO</p>
                       <p className="text-lg font-black text-purple-600">$4.5k</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* RECORDER MODAL */}
      {showRecorder && (
        <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-md rounded-[48px] overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-purple-600 p-6 flex justify-between items-center text-white">
              <span className="font-black text-[10px] uppercase tracking-widest">Grabador Semanal</span>
              <button onClick={() => setShowRecorder(false)}><X size={24}/></button>
            </div>
            <div className="aspect-[3/4] bg-black relative flex items-center justify-center">
              <video ref={videoPreviewRef} autoPlay muted className="w-full h-full object-cover" />
              {isRecording && (
                <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-600 px-4 py-2 rounded-full animate-pulse">
                   <div className="w-2 h-2 bg-white rounded-full"></div>
                   <span className="text-white text-[10px] font-black uppercase">GRABANDO</span>
                </div>
              )}
            </div>
            <div className="p-10 flex flex-col items-center gap-6">
              {!isRecording ? (
                 <button onClick={startRecording} className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 active:scale-95 transition-all">
                    <Camera size={32} />
                 </button>
              ) : (
                 <button onClick={stopRecording} className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 active:scale-95 transition-all">
                    <StopCircle size={32} />
                 </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelDashboard;
