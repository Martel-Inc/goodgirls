
import React from 'react';
import { Link } from 'react-router-dom';
import ModelCard from './ModelCard';
import { User } from '../types';
import { MOCK_CATALOG_MODELS } from '../constants';

interface CatalogProps {
  lang: 'ES' | 'EN';
  user: User | null;
}

const Catalog: React.FC<CatalogProps> = ({ lang, user }) => {
  return (
    <div className="relative">
      {/* Banners de inicio para usuarios no registrados */}
      {!user && (
        <div className="w-full mb-12 flex flex-col lg:flex-row gap-6 animate-in slide-in-from-top-4 duration-700">
          
          {/* BANNER CLIENTE */}
          <div className="flex-1 bg-white/40 backdrop-blur-md border-4 border-purple-200/50 rounded-[48px] p-8 shadow-2xl flex flex-col justify-between group hover:border-purple-300 transition-all">
             <div className="text-center lg:text-left mb-6">
                <h2 className="text-3xl font-montserrat font-black text-purple-900 tracking-tighter mb-2 uppercase leading-none">Socio Cliente</h2>
                <p className="text-gray-500 font-bold text-xs tracking-tight uppercase">
                  Privacidad y <span className="text-purple-600">Seguridad Total</span> en cada cita.
                </p>
             </div>
             <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/login" className="flex-1 px-8 py-4 bg-purple-600 text-white font-black rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all text-center text-[10px] tracking-widest uppercase">Ingresar</Link>
                <Link to="/login" className="flex-1 px-8 py-4 border-4 border-purple-600 text-purple-600 font-black rounded-2xl hover:bg-purple-50 transition-all text-center text-[10px] tracking-widest uppercase">Registrar Socio</Link>
             </div>
          </div>

          {/* BANNER QUIERO SER MODELO */}
          <div className="flex-1 bg-gradient-to-br from-pink-500/10 to-purple-600/10 backdrop-blur-md border-4 border-pink-200/50 rounded-[48px] p-8 shadow-2xl flex flex-col justify-between group hover:border-pink-300 transition-all relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
             </div>
             <div className="text-center lg:text-left mb-6 relative z-10">
                <h2 className="text-3xl font-montserrat font-black text-pink-600 tracking-tighter mb-2 uppercase leading-none">Quiero ser Modelo</h2>
                <p className="text-gray-500 font-bold text-xs tracking-tight uppercase">
                  Ingresos <span className="text-pink-600">Premium</span> y monitoreo GPS 24/7.
                </p>
             </div>
             <div className="flex flex-col sm:flex-row gap-3 relative z-10">
                <Link to="/register-model" className="flex-1 px-8 py-4 bg-pink-600 text-white font-black rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all text-center text-[10px] tracking-widest uppercase">Registrarme</Link>
                <div className="flex-1 px-8 py-4 bg-white/50 text-pink-600 font-black rounded-2xl border-2 border-pink-200 text-center text-[8px] flex items-center justify-center uppercase leading-tight">
                   Gana hasta el 70% por servicio
                </div>
             </div>
          </div>

        </div>
      )}

      {/* Grid de 20 Modelos */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 ${!user ? 'opacity-90 grayscale-[0.2]' : ''}`}>
        {MOCK_CATALOG_MODELS.map(model => (
          <ModelCard key={model.id} model={model} lang={lang} />
        ))}
      </div>
      
      {/* Footer de Seguridad */}
      <div className="mt-20 text-center border-t-4 border-dashed border-gray-200 pt-12 pb-20">
         <h3 className="text-[12px] font-black text-gray-400 uppercase tracking-[0.5em] mb-6">MARTEL MODEL AGENCY - GOOD GIRLS TO GOOD TIMES</h3>
         <p className="max-w-3xl mx-auto text-xs font-bold text-gray-400 leading-relaxed uppercase px-4">
            Cada perfil en este catálogo ha sido verificado físicamente. Los servicios contratados incluyen monitoreo en tiempo real por el equipo de operaciones. No se permiten cambios de ubicación sin autorización.
         </p>
      </div>
    </div>
  );
};

export default Catalog;
