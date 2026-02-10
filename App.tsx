
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Catalog from './components/Catalog';
import Login from './components/Login';
import ModelRegistration from './components/ModelRegistration';
import AdminDashboard from './components/AdminDashboard';
import OperationsDashboard from './components/OperationsDashboard';
import ModelDashboard from './components/ModelDashboard';
import { User, UserRole } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [lang, setLang] = useState<'ES' | 'EN'>('ES');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Persistence simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('martel_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('martel_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('martel_user');
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100 font-inter">
        <Navbar 
          user={user} 
          lang={lang} 
          setLang={setLang} 
          onLogout={handleLogout}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />
        
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Catalog lang={lang} user={user} />} />
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />
            <Route path="/register-model" element={<ModelRegistration lang={lang} />} />
            
            {/* Role Protected Routes */}
            <Route 
              path="/admin/*" 
              element={user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/" />} 
            />
            <Route 
              path="/operations/*" 
              element={user?.role === UserRole.OPERATIONS ? <OperationsDashboard /> : <Navigate to="/" />} 
            />
            <Route 
              path="/model-panel/*" 
              element={user?.role === UserRole.MODEL ? <ModelDashboard user={user} /> : <Navigate to="/" />} 
            />
          </Routes>
        </main>
        
        {/* Real-time location monitor (Simulated) */}
        {user?.role === UserRole.MODEL && (
          <div className="fixed bottom-4 right-4 bg-green-500 text-white p-3 rounded-full shadow-lg animate-pulse">
            <span className="text-xs font-bold">MONITORING ACTIVE</span>
          </div>
        )}
      </div>
    </Router>
  );
};

export default App;
