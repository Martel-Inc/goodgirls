
import React from 'react';
import { Model } from '../types';
import { Star, CheckCircle2, MapPin } from 'lucide-react';

interface ModelCardProps {
  model: Model;
  lang: 'ES' | 'EN';
}

const ModelCard: React.FC<ModelCardProps> = ({ model, lang }) => {
  return (
    <div className="bg-white rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] border-4 border-transparent hover:border-pink-400 transition-all group relative animate-in fade-in duration-700">
      <div className="relative h-[420px] overflow-hidden">
        <img 
          src={model.photos[0]} 
          alt={model.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent"></div>
        
        {/* CIUDAD - UBICACIÓN OBLIGATORIA */}
        <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md text-white px-5 py-2.5 rounded-2xl text-[11px] font-black flex items-center space-x-2 border-2 border-white/20 shadow-2xl">
          <MapPin size={14} className="text-pink-400" />
          <span className="uppercase tracking-widest">{model.city}</span>
        </div>

        <div className="absolute top-6 right-6 bg-white text-purple-900 px-4 py-2 rounded-2xl text-[10px] font-black flex items-center space-x-1 shadow-2xl border-b-4 border-gray-200">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          <span>{model.rating.toFixed(1)}</span>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
           <div className="flex justify-between items-end">
              <div>
                <h3 className="font-montserrat font-black text-4xl text-white tracking-tighter uppercase leading-none mb-2">
                  {model.name}
                </h3>
                <span className="inline-block bg-yellow-400 text-purple-900 text-[10px] font-black px-4 py-1.5 rounded-full uppercase shadow-xl">
                  {model.age} {lang === 'ES' ? 'AÑOS' : 'YEARS'}
                </span>
              </div>
              <div className="text-right">
                {/* PRECIO OBLIGATORIO - SIN ETIQUETA POR HORA */}
                <p className="text-pink-400 font-black text-3xl leading-none drop-shadow-lg">${model.price}</p>
                <p className="text-[9px] text-white/70 font-black uppercase tracking-[0.2em] mt-2">COSTO TOTAL</p>
              </div>
           </div>
        </div>
      </div>
      
      <div className="p-8">
        <p className="text-[11px] text-gray-500 font-bold leading-relaxed mb-6 italic line-clamp-2 uppercase tracking-tight">
          "{model.description}"
        </p>

        <div className="space-y-3">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Servicios Destacados:</p>
          <div className="flex flex-col gap-2">
            {model.services.slice(0, 3).map((service, idx) => (
              <div key={idx} className="flex items-center space-x-3 bg-gray-50 p-3.5 rounded-2xl border border-gray-100 group-hover:bg-purple-50 transition-colors">
                <CheckCircle2 size={14} className="text-purple-600" />
                <span className="text-[10px] font-black text-purple-900 uppercase tracking-tight">{service}</span>
              </div>
            ))}
          </div>
        </div>
        
        <button className="w-full mt-8 py-5 bg-purple-600 text-white text-[11px] font-black rounded-[24px] uppercase tracking-[0.2em] hover:bg-purple-700 transition-all shadow-[0_15px_35px_rgba(147,51,234,0.3)] active:scale-95">
           VER PERFIL COMPLETO
        </button>
      </div>
    </div>
  );
};

export default ModelCard;
