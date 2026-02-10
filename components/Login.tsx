
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let role = UserRole.CLIENT;
    if (email.includes('admin')) role = UserRole.ADMIN;
    else if (email.includes('ops')) role = UserRole.OPERATIONS;
    else if (email.includes('model')) role = UserRole.MODEL;

    // Added missing registrationDate and totalServices properties to satisfy User interface requirements
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0],
      role,
      balance: 0,
      referralCount: 0,
      registrationDate: new Date().toISOString().split('T')[0],
      totalServices: 0
    });
  };

  return (
    <div className="max-w-lg mx-auto mt-10">
      <div className="bg-white rounded-[48px] shadow-[0_30px_100px_rgba(0,0,0,0.15)] border-4 border-purple-50 overflow-hidden relative p-12">
        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400"></div>
        
        <div className="text-center mb-10">
          <h2 className="text-4xl font-montserrat font-black text-purple-900 tracking-tighter mb-2 uppercase">INGRESAR</h2>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Gestión de Socios Martel</p>
        </div>

        {/* MODULO ARRIBA: Ingresar Mail / Pass */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <input 
                type="email" 
                required
                className="w-full px-8 py-5 rounded-[32px] bg-gray-50 border-4 border-transparent focus:border-purple-200 focus:bg-white outline-none transition-all font-bold text-purple-900 placeholder:text-gray-300 shadow-inner"
                placeholder="USUARIO O CORREO"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative group">
              <input 
                type="password" 
                required
                className="w-full px-8 py-5 rounded-[32px] bg-gray-50 border-4 border-transparent focus:border-purple-200 focus:bg-white outline-none transition-all font-bold text-purple-900 placeholder:text-gray-300 shadow-inner"
                placeholder="CONTRASEÑA"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-6 bg-purple-600 text-white font-black rounded-[32px] shadow-[0_15px_40px_rgba(147,51,234,0.3)] hover:bg-purple-700 hover:-translate-y-1 transition-all active:scale-95 uppercase tracking-widest text-sm"
          >
            INGRESAR AHORA
          </button>
        </form>

        {/* MODULO ABAJO: Registrarse */}
        <div className="mt-12 pt-10 border-t-4 border-dashed border-gray-50 text-center">
           <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6">
              ¿No eres socio aún? <span className="text-pink-600">Regístrate ES GRATIS</span>
           </h3>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-3 py-5 rounded-3xl border-4 border-gray-100 hover:bg-gray-50 transition-all active:scale-95 group">
                <img src="https://www.google.com/favicon.ico" className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all" alt="Google" />
                <span className="text-[10px] font-black text-gray-500 uppercase">GOOGLE</span>
              </button>
              <button className="flex items-center justify-center space-x-3 py-5 rounded-3xl border-4 border-purple-600 text-purple-600 hover:bg-purple-50 transition-all active:scale-95">
                <span className="text-[10px] font-black uppercase">CREAR CUENTA</span>
              </button>
           </div>
           
           <p className="mt-8 text-[9px] font-bold text-gray-300 uppercase leading-relaxed max-w-xs mx-auto">
              Al registrarte aceptas nuestras políticas de seguridad, discreción y garantía del servicio.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
