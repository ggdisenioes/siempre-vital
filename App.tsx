import React, { useState, createContext, useContext, useEffect } from 'react';
import { backend } from './services/mockBackend';
import { User } from './types';
import { Navbar, Footer, WhatsAppButton } from './components/Layout';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ContentDetail } from './pages/ContentDetail';
import { AdminDashboard } from './pages/AdminDashboard';
import { Lock } from 'lucide-react';

// --- Auth Context ---
interface AuthContextType {
  user: User | null;
  login: (email: string) => Promise<void>;
  logout: () => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedContentId: string | null;
  setSelectedContentId: (id: string | null) => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);
export const useAuth = () => useContext(AuthContext);

// --- Login Page Component ---
const LoginPage = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email);
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-slate-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
        <div className="flex justify-center mb-6">
           <div className="bg-sv-lightPink p-4 rounded-full">
             <Lock className="text-sv-pink w-8 h-8" />
           </div>
        </div>
        <h2 className="text-2xl font-serif font-bold text-center mb-6 text-gray-800">Acceso a SiempreVital</h2>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              required
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-sv-green focus:border-transparent outline-none"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-sv-green hover:bg-sv-darkGreen text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100">
           <p className="text-xs text-center text-gray-400 mb-2">Credenciales Demo:</p>
           <div className="flex flex-wrap justify-center gap-2 text-xs">
             <button onClick={() => setEmail('admin@siemprevital.com')} className="bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">Admin</button>
             <button onClick={() => setEmail('cliente@gmail.com')} className="bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">Cliente Activo</button>
             <button onClick={() => setEmail('vencido@gmail.com')} className="bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">Cliente Vencido</button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Pricing / Subscription Page ---
const PricingPage = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl font-serif font-bold text-sv-pink mb-4">Invierte en tu Bienestar</h1>
            <p className="text-gray-600 mb-12 text-lg">Acceso ilimitado a todo nuestro catálogo de salud y vida sana.</p>
            
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-sm mx-auto border-t-8 border-sv-green transform hover:scale-105 transition-transform duration-300">
                <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Plan Mensual</h3>
                    <div className="flex justify-center items-baseline my-6">
                        <span className="text-5xl font-extrabold text-sv-green">$9.99</span>
                        <span className="text-gray-500 ml-2">/mes</span>
                    </div>
                    <ul className="text-left space-y-4 mb-8 text-gray-600">
                        <li className="flex items-center"><span className="text-sv-green mr-2">✓</span> Acceso ilimitado a +500 revistas</li>
                        <li className="flex items-center"><span className="text-sv-green mr-2">✓</span> Lectura offline (app móvil)</li>
                        <li className="flex items-center"><span className="text-sv-green mr-2">✓</span> Cancela cuando quieras</li>
                    </ul>
                    <a 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); alert("En una app real, esto redirige al checkout de Hotmart."); }}
                      className="block w-full bg-sv-red hover:bg-red-600 text-white font-bold py-4 rounded-lg shadow-lg transition-colors"
                    >
                        SUSCRIBIRME CON HOTMART
                    </a>
                    <p className="text-xs text-gray-400 mt-4">Pago seguro procesado por Hotmart. Garantía de 7 días.</p>
                </div>
            </div>
        </div>
    )
}

// --- Main App Component ---
export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedContentId, setSelectedContentId] = useState<string | null>(null);

  const login = async (email: string) => {
    const u = await backend.login(email);
    setUser(u);
    setCurrentPage(u.role === 'ADMIN' ? 'admin' : 'home');
  };

  const logout = () => {
    backend.logout();
    setUser(null);
    setCurrentPage('home');
  };

  // Basic Router Logic
  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'catalog': return <Catalog />;
      case 'login': return <LoginPage />;
      case 'pricing': return <PricingPage />;
      case 'detail': 
        return selectedContentId ? <ContentDetail contentId={selectedContentId} /> : <Catalog />;
      case 'admin':
        if (user?.role === 'ADMIN' || user?.role === 'MANAGER') return <AdminDashboard />;
        return <div className="text-center p-20 text-red-500 font-bold">Acceso Denegado</div>;
      default: return <Home />;
    }
  };

  return (
    <AuthContext.Provider value={{ 
        user, 
        login, 
        logout, 
        currentPage, 
        setCurrentPage,
        selectedContentId,
        setSelectedContentId 
    }}>
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-800">
        <Navbar />
        <main className="flex-grow">
          {renderPage()}
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </AuthContext.Provider>
  );
}
