
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User as UserIcon, LogOut, Shield, Settings, Activity, Globe } from 'lucide-react';
import { User, UserRole } from '../types';
import { APP_NAME, APP_SUBTITLE, TAGLINE_ES } from '../constants';

interface NavbarProps {
  user: User | null;
  lang: 'ES' | 'EN';
  setLang: (l: 'ES' | 'EN') => void;
  onLogout: () => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (o: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, lang, setLang, onLogout, isMenuOpen, setIsMenuOpen }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="martel-header shadow-[0_10px_40px_rgba(0,0,0,0.3)] text-white relative z-[110] border-b-2 border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo Profesional de Lujo */}
          <Link to="/" className="flex flex-col items-center group">
            <div className="flex flex-col items-center leading-none">
              <span className="font-playfair font-black italic text-5xl tracking-[-0.05em] logo-glow leading-none">
                {APP_NAME}
              </span>
              <span className="font-montserrat font-bold text-[9px] tracking-[0.6em] text-white/70 mt-1 uppercase ml-[0.6em]">
                {APP_SUBTITLE}
              </span>
            </div>
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/40 to-transparent mt-2"></div>
            <p className="text-[8px] font-black tracking-[0.4em] opacity-90 mt-1 uppercase text-yellow-300 logo-glow">
              {TAGLINE_ES}
            </p>
          </Link>

          {/* Right Controls */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setLang(lang === 'ES' ? 'EN' : 'ES')}
              className="hidden sm:flex items-center space-x-2 text-[10px] font-black bg-white/10 px-5 py-2.5 rounded-full hover:bg-white/20 transition-all border border-white/20 uppercase tracking-widest"
            >
              <Globe size={14} className="text-pink-400" />
              <span>{lang}</span>
            </button>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3.5 bg-white text-purple-900 rounded-[20px] hover:scale-105 transition-all shadow-2xl border-b-4 border-gray-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Overlay */}
      {isMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
          <div className="absolute top-24 right-6 w-80 bg-white rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.4)] z-[111] overflow-hidden border-4 border-purple-50 animate-in slide-in-from-top-4 duration-300">
            <div className="p-8 flex flex-col space-y-3 text-purple-950 font-black uppercase text-[10px] tracking-widest">
              {!user ? (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="py-5 px-6 rounded-3xl bg-purple-50 text-purple-600 hover:bg-purple-100 transition-all border border-purple-100">Panel Socio Cliente</Link>
                  <Link to="/register-model" onClick={() => setIsMenuOpen(false)} className="py-5 px-6 rounded-3xl bg-pink-600 text-white hover:bg-pink-700 transition-all text-center shadow-lg shadow-pink-200">Postulación Modelos</Link>
                  <div className="h-[2px] bg-gray-50 my-3"></div>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="py-5 px-6 rounded-3xl border-2 border-purple-900 text-purple-900 hover:bg-purple-50 transition-all text-center">Operaciones / Admin</Link>
                </>
              ) : (
                <>
                  <div className="flex items-center space-x-4 bg-gray-50 p-5 rounded-[30px] mb-4 border border-gray-100">
                    <div className="bg-gradient-to-br from-pink-500 to-purple-700 p-2.5 rounded-2xl text-white shadow-lg"><UserIcon size={22} /></div>
                    <div className="flex flex-col">
                      <span className="text-xs truncate font-black">{user.name}</span>
                      <span className="text-[9px] font-black text-pink-500 uppercase">{user.role}</span>
                    </div>
                  </div>
                  
                  {user.role === UserRole.MODEL && (
                    <Link to="/model-panel" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-5 hover:bg-pink-50 rounded-3xl transition-all border border-transparent hover:border-pink-100">
                      <Settings size={20} className="text-pink-500" /> <span>Panel de Modelo</span>
                    </Link>
                  )}
                  
                  {user.role === UserRole.OPERATIONS && (
                    <Link to="/operations" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-5 hover:bg-blue-50 rounded-3xl transition-all border border-transparent hover:border-blue-100">
                      <Activity size={20} className="text-blue-500" /> <span>Panel Operativo</span>
                    </Link>
                  )}
                  
                  {user.role === UserRole.ADMIN && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-4 p-5 hover:bg-purple-50 rounded-3xl transition-all border border-transparent hover:border-purple-100">
                      <Shield size={20} className="text-purple-600" /> <span>Admin Command</span>
                    </Link>
                  )}
                  
                  <div className="h-[2px] bg-gray-50 my-4"></div>
                  <button 
                    onClick={handleLogoutClick}
                    className="flex items-center space-x-4 p-5 text-red-500 hover:bg-red-50 rounded-3xl transition-all w-full text-left font-black"
                  >
                    <LogOut size={20} /> <span>Cerrar Sesión</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
