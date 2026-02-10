
import React, { useState, useRef } from 'react';
import { MANDATORY_PHOTOS, OPTIONAL_PHOTOS, AVAILABLE_SERVICES, SERVICE_POLICIES } from '../constants';
import { Camera, CheckCircle, Info, FileText, Send, Video, Trash2, Plus, X, StopCircle, RefreshCw } from 'lucide-react';

interface ModelRegistrationProps {
  lang: 'ES' | 'EN';
}

const ModelRegistration: React.FC<ModelRegistrationProps> = ({ lang }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    age: '',
    services: [] as string[],
    description: '',
    price: '',
    consent: false
  });

  const [uploadedPhotos, setUploadedPhotos] = useState<Record<string, string>>({});
  const [weeklyVideo, setWeeklyVideo] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [showRecorder, setShowRecorder] = useState(false);
  
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const videoPreviewRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const handleFileChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedPhotos(prev => ({ ...prev, [id]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setWeeklyVideo(url);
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
        setWeeklyVideo(url);
        stream.getTracks().forEach(track => track.stop());
        setIsRecording(false);
        setShowRecorder(false);
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      alert("Error al acceder a la cámara: " + err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
  };

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service) 
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const mandatoryCount = Object.keys(uploadedPhotos).filter(id => MANDATORY_PHOTOS.some(m => m.id === id)).length;

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-[48px] shadow-2xl overflow-hidden border-4 border-pink-100 mb-20 animate-in zoom-in-95 duration-500">
      <div className="bg-gradient-to-r from-pink-600 to-purple-700 p-10 text-white">
        <h2 className="text-4xl font-montserrat font-black mb-1 uppercase text-center tracking-tighter">SOLICITUD DE INGRESO</h2>
        <p className="text-center text-[10px] font-black opacity-80 uppercase tracking-[0.4em]">Proceso de Selección Martel Agency</p>
      </div>

      <div className="flex bg-pink-50 border-b-2 border-pink-100 overflow-x-auto">
        {[1, 2, 3].map(i => (
          <div key={i} className={`flex-1 text-center py-6 font-black text-[10px] uppercase tracking-widest min-w-[150px] transition-all ${step === i ? 'text-pink-600 bg-white border-b-8 border-pink-600' : 'text-gray-400'}`}>
            {i === 1 ? '1. Perfil y Servicios' : i === 2 ? '2. Fotos y Video' : '3. Firma y Consentimiento'}
          </div>
        ))}
      </div>

      <div className="p-10">
        {step === 1 && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 ml-1 tracking-widest">Nombre Artístico</label>
                  <input 
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-4 border-transparent focus:border-pink-200 outline-none font-bold text-purple-900 transition-all" 
                    placeholder="EJ. SOFIA"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 ml-1 tracking-widest">Edad</label>
                  <input 
                    type="number" 
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-4 border-transparent focus:border-pink-200 outline-none font-bold text-purple-900 transition-all"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 ml-1 tracking-widest">Descripción (Máximo 5 renglones)</label>
                  <textarea 
                    rows={5}
                    maxLength={250}
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-4 border-transparent focus:border-pink-200 outline-none font-bold text-purple-900 transition-all resize-none" 
                    placeholder="Cuéntanos sobre ti..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                  <p className="text-[9px] font-black text-right text-gray-300 mt-1 uppercase">Máximo 5 líneas</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-6 ml-1 tracking-widest">Servicios Disponibles</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {AVAILABLE_SERVICES.map(service => (
                  <button 
                    key={service}
                    onClick={() => toggleService(service)}
                    className={`px-4 py-4 rounded-xl text-[9px] font-black border-2 transition-all uppercase tracking-tighter leading-none ${formData.services.includes(service) ? 'bg-pink-600 border-pink-600 text-white shadow-xl scale-105' : 'bg-white border-gray-100 text-gray-400 hover:border-pink-200'}`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => setStep(2)} className="w-full py-6 bg-pink-600 text-white font-black rounded-[32px] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-sm">
              CONTINUAR A CARGA MULTIMEDIA
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-10 animate-in fade-in duration-500">
            {/* FOTOS SECCIÓN */}
            <div>
              <h3 className="text-sm font-black text-purple-900 uppercase tracking-widest mb-4">Fotos de Perfil (10 Espacios)</h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-6 tracking-tighter">Sube las 5 obligatorias y hasta 5 opcionales para mejor visibilidad.</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {/* OBLIGATORIAS */}
                {MANDATORY_PHOTOS.map(p => (
                  <div key={p.id} className="relative group">
                    <p className="text-[8px] font-black text-pink-600 uppercase tracking-tighter mb-2 text-center h-4">OBLIGATORIA: {p.label}</p>
                    {/* Fix: Ensure the ref callback returns void to avoid type errors with implicit returns of the element */}
                    <input type="file" accept="image/*" className="hidden" ref={el => { fileInputRefs.current[p.id] = el; }} onChange={(e) => handleFileChange(p.id, e)} />
                    <div onClick={() => fileInputRefs.current[p.id]?.click()} className={`aspect-[3/4] rounded-2xl border-4 border-dashed flex flex-col items-center justify-center overflow-hidden relative transition-all cursor-pointer ${uploadedPhotos[p.id] ? 'border-pink-400' : 'border-pink-100 bg-pink-50/30'}`}>
                      {uploadedPhotos[p.id] ? (
                        <>
                          <img src={uploadedPhotos[p.id]} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><Camera className="text-white" size={24} /></div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center p-4">
                          <Camera size={24} className="text-pink-200 mb-2" />
                          <span className="text-[8px] font-black text-pink-300 uppercase">SUBIR</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {/* OPCIONALES */}
                {OPTIONAL_PHOTOS.map(p => (
                  <div key={p.id} className="relative group">
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-tighter mb-2 text-center h-4">OPCIONAL</p>
                    {/* Fix: Ensure the ref callback returns void to avoid type errors with implicit returns of the element */}
                    <input type="file" accept="image/*" className="hidden" ref={el => { fileInputRefs.current[p.id] = el; }} onChange={(e) => handleFileChange(p.id, e)} />
                    <div onClick={() => fileInputRefs.current[p.id]?.click()} className={`aspect-[3/4] rounded-2xl border-4 border-dashed flex flex-col items-center justify-center overflow-hidden relative transition-all cursor-pointer ${uploadedPhotos[p.id] ? 'border-purple-400' : 'border-gray-100 bg-gray-50'}`}>
                      {uploadedPhotos[p.id] ? (
                        <>
                          <img src={uploadedPhotos[p.id]} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><Plus className="text-white" size={24} /></div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center p-4">
                          <Plus size={24} className="text-gray-200 mb-2" />
                          <span className="text-[8px] font-black text-gray-300 uppercase">AÑADIR</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* VIDEO SECCIÓN */}
            <div className="bg-purple-50 p-8 rounded-[40px] border-4 border-dashed border-purple-200">
               <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex-1 text-center md:text-left">
                     <h4 className="text-xs font-black text-purple-900 uppercase tracking-widest mb-2">Video Semanal Obligatorio</h4>
                     <p className="text-[10px] text-purple-400 font-bold uppercase">Sube de tu galería o graba directamente en la app para verificar tu perfil real.</p>
                  </div>
                  <div className="flex gap-4">
                     <button onClick={() => videoInputRef.current?.click()} className="px-6 py-4 bg-white text-purple-600 rounded-2xl font-black text-[10px] uppercase shadow-md border border-purple-100 hover:bg-purple-100 transition-all flex items-center gap-2">
                        <Plus size={16} /> GALERÍA
                     </button>
                     <button onClick={() => setShowRecorder(true)} className="px-6 py-4 bg-purple-600 text-white rounded-2xl font-black text-[10px] uppercase shadow-lg hover:bg-purple-700 transition-all flex items-center gap-2">
                        <Camera size={16} /> GRABAR EN VIVO
                     </button>
                  </div>
               </div>
               
               <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={handleVideoChange} />

               {weeklyVideo && !showRecorder && (
                 <div className="mt-8 relative max-w-sm mx-auto group">
                    <video src={weeklyVideo} className="w-full rounded-3xl shadow-2xl border-4 border-white" controls />
                    <button onClick={() => setWeeklyVideo(null)} className="absolute -top-3 -right-3 bg-red-500 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"><X size={16}/></button>
                 </div>
               )}
            </div>

            {/* RECORDER MODAL */}
            {showRecorder && (
               <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
                  <div className="bg-white w-full max-w-md rounded-[48px] overflow-hidden shadow-2xl flex flex-col">
                     <div className="bg-purple-600 p-6 flex justify-between items-center">
                        <span className="text-white font-black text-[10px] uppercase tracking-widest">Grabador de Video Martel</span>
                        <button onClick={() => setShowRecorder(false)} className="text-white"><X size={24}/></button>
                     </div>
                     <div className="aspect-[3/4] bg-black relative flex items-center justify-center">
                        <video ref={videoPreviewRef} autoPlay muted className="w-full h-full object-cover" />
                        {isRecording && (
                          <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-600 px-4 py-2 rounded-full animate-pulse">
                             <div className="w-2 h-2 bg-white rounded-full"></div>
                             <span className="text-white text-[10px] font-black uppercase tracking-widest">GRABANDO</span>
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
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Graba un video corto saludando</p>
                     </div>
                  </div>
               </div>
            )}

            <div className="flex space-x-4 mt-8">
              <button onClick={() => setStep(1)} className="flex-1 py-5 border-4 border-gray-100 text-gray-400 font-black rounded-[24px] hover:bg-gray-50 uppercase tracking-widest text-xs">VOLVER</button>
              <button 
                onClick={() => setStep(3)} 
                disabled={mandatoryCount < 5 || !weeklyVideo}
                className={`flex-[2] py-5 font-black rounded-[24px] shadow-2xl transition-all uppercase tracking-widest text-xs ${mandatoryCount >= 5 && weeklyVideo ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                CONTINUAR A FIRMA
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-in fade-in duration-500">
             <div className="bg-gray-50 p-10 rounded-[40px] border-4 border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                   <div className="bg-purple-600 p-2 rounded-xl text-white"><FileText size={20} /></div>
                   <h4 className="font-black text-purple-900 uppercase text-sm tracking-tighter">Políticas y Uso de Imagen</h4>
                </div>
                <div className="h-72 overflow-y-auto p-6 bg-white rounded-3xl border border-gray-200 text-[11px] leading-relaxed font-bold text-gray-500 custom-scrollbar uppercase">
                  <p className="text-purple-900 font-black mb-4 underline">CONSENTIMIENTO EXPLÍCITO:</p>
                  <p className="mb-4">1. La modelo gestiona su disponibilidad absoluta a través de la app. Si está 'No Disponible', no recibirá solicitudes.</p>
                  <p className="mb-4">2. Se requiere subir un video semanal de al menos 10 segundos. La falta de este video suspenderá el perfil automáticamente.</p>
                  <p className="mb-4">3. Las fotos deben ser: Frente (Rostro), Cuerpo Completo Frente, De Espaldas volteando al frente, Traje de Baño y Vestido Corto.</p>
                  <p className="mb-4">{SERVICE_POLICIES.GENERAL}</p>
                  <p className="mb-4">{SERVICE_POLICIES.MONITORING}</p>
                </div>
             </div>

             <div className="bg-white p-10 rounded-[40px] border-4 border-dashed border-gray-200 text-center shadow-inner relative">
                <p className="text-[10px] font-black text-gray-300 mb-6 uppercase tracking-[0.4em]">Dibuja tu firma digital aquí</p>
                <div className="h-40 bg-gray-50 rounded-3xl border border-gray-100 cursor-crosshair flex items-center justify-center">
                   <span className="text-gray-200 text-5xl font-black opacity-10">FIRMA MARTEL</span>
                </div>
             </div>

             <div className="flex items-start space-x-4 bg-pink-50 p-6 rounded-3xl border-2 border-pink-100">
               <input 
                  type="checkbox" 
                  id="consent" 
                  className="mt-1 w-8 h-8 rounded-xl accent-pink-600 cursor-pointer" 
                  checked={formData.consent}
                  onChange={(e) => setFormData({...formData, consent: e.target.checked})}
               />
               <label htmlFor="consent" className="text-[11px] text-pink-900 font-black leading-tight uppercase tracking-tight">
                  Acepto los términos, la política de video semanal y las 5 fotos obligatorias para mi perfil verificado.
               </label>
             </div>

             <div className="flex space-x-4">
              <button onClick={() => setStep(2)} className="flex-1 py-6 border-4 border-gray-100 text-gray-400 font-black rounded-[32px] hover:bg-gray-50 uppercase tracking-widest text-xs">VOLVER</button>
              <button 
                disabled={!formData.consent}
                onClick={() => alert("Solicitud enviada. Un administrador revisará tus 10 fotos y video para activar tu perfil.")} 
                className={`flex-[2] py-6 flex items-center justify-center space-x-4 text-white font-black rounded-[32px] shadow-2xl transition-all uppercase tracking-widest text-sm ${formData.consent ? 'bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-[1.02]' : 'bg-gray-300'}`}
              >
                <Send size={24} />
                <span>ENVIAR SOLICITUD COMPLETA</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModelRegistration;
