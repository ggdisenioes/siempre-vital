import React, { useState } from 'react';
import { Menu, X, User, LogOut, Shield, Search, Twitter, Facebook, Youtube, Phone, Mail, MessageCircle } from 'lucide-react';
import { useAuth } from '../App';

export const WhatsAppButton = () => (
  <a
    href="https://wa.me/123456789"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110 z-50"
    aria-label="Contactar por WhatsApp"
  >
    <MessageCircle className="w-8 h-8" />
  </a>
);

export const Logo = ({ className = "h-12" }: { className?: string }) => (
  <svg viewBox="0 0 400 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Stylized V / Person / Leaves */}
    <path d="M200 40 C 180 20, 160 50, 180 80 C 190 60, 210 60, 220 80 C 240 50, 220 20, 200 40" fill="#A01E5B" /> {/* Head */}
    <path d="M150 50 C 170 70, 190 100, 200 130 C 210 100, 230 70, 250 50 C 230 80, 210 100, 200 150 C 190 100, 170 80, 150 50" fill="#6CBF4B" /> {/* Leaves/Arms */}
    <path d="M200 130 L 195 150 L 205 150 Z" fill="#006400" /> {/* Stem base */}
    
    {/* Text: Siempre */}
    <text x="10" y="110" fontFamily="'Merriweather', serif" fontSize="60" fill="#A01E5B" fontWeight="bold">Siempre</text>
    
    {/* Text: V (part of graphic) */}
    {/* The V is formed by the green leaves above */}
    
    {/* Text: ital */}
    <text x="240" y="110" fontFamily="'Merriweather', serif" fontSize="60" fill="#006400" fontWeight="bold">ital</text>
  </svg>
);

export const Navbar = () => {
  const { user, logout, setCurrentPage } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navigate = (page: string) => {
    setCurrentPage(page);
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Títulos', page: 'catalog' },
    { name: 'Noticias', page: 'home' }, // Assuming mocked for now
    { name: 'Quienes Somos', page: 'home' },
    { name: 'Suscribirme', page: 'pricing' },
    { name: 'Chat en línea', page: 'home' },
    { name: 'Preguntas frecuentes', page: 'home' },
    { name: 'Contacto', page: 'home' },
  ];

  return (
    <nav className="bg-slate-50/90 backdrop-blur-sm sticky top-0 z-40 font-sans text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Left: Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => navigate('home')}>
            <Logo className="h-16 w-auto" />
          </div>

          {/* Center: Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => navigate(link.page)}
                className="text-gray-700 hover:text-sv-pink transition-colors font-bold uppercase text-xs tracking-wide"
              >
                {link.name}
              </button>
            ))}
             <button className="text-gray-500 hover:text-sv-green">
                <Search size={18} />
             </button>
          </div>

          {/* Right: Auth/User */}
          <div className="hidden lg:flex items-center space-x-4 pl-4 border-l border-gray-300 ml-4">
             {user ? (
               <div className="flex items-center space-x-3">
                 {user.role === 'ADMIN' && (
                   <button onClick={() => navigate('admin')} className="text-gray-500 hover:text-sv-green" title="Admin">
                     <Shield size={18} />
                   </button>
                 )}
                 <div className="text-right">
                    <span className="block text-xs font-bold text-gray-800">{user.name}</span>
                    <span className="block text-[10px] text-sv-pink">{user.subscriptionStatus}</span>
                 </div>
                 <button onClick={logout} className="text-gray-500 hover:text-red-500">
                   <LogOut size={18} />
                 </button>
               </div>
             ) : (
               <button 
                 onClick={() => navigate('login')}
                 className="flex items-center text-xs font-bold text-gray-600 hover:text-sv-pink"
               >
                 <User size={16} className="mr-1" /> INGRESAR
               </button>
             )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full z-50">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => navigate(link.page)}
                className="block w-full text-left px-3 py-3 text-gray-700 font-bold border-b border-gray-50"
              >
                {link.name}
              </button>
            ))}
             {user ? (
               <>
                 <button onClick={() => navigate('admin')} className="block w-full text-left px-3 py-3 text-sv-pink font-bold">Mi Cuenta / Admin</button>
                 <button onClick={logout} className="block w-full text-left px-3 py-3 text-red-500">Cerrar Sesión</button>
               </>
             ) : (
                <button onClick={() => navigate('login')} className="block w-full text-left px-3 py-3 text-sv-green font-bold">Ingresar</button>
             )}
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-white border-t border-gray-200 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        {/* Left: Socials */}
        <div className="flex flex-col items-center md:items-start">
           <h4 className="font-bold text-gray-800 tracking-widest uppercase mb-6 text-sm">Encontranos en las RRSS</h4>
           <div className="flex space-x-6">
              <a href="#" className="text-sv-green hover:text-sv-darkGreen"><Facebook size={24} /></a>
              <a href="#" className="text-sv-green hover:text-sv-darkGreen"><Twitter size={24} /></a>
              <a href="#" className="text-sv-green hover:text-sv-darkGreen"><Youtube size={24} /></a>
           </div>
        </div>

        {/* Right: Contact */}
        <div className="flex flex-col items-center md:items-start">
           <h4 className="font-bold text-gray-800 tracking-widest uppercase mb-6 text-sm">Contactanos</h4>
           <div className="space-y-3 text-sm text-gray-600">
             <div className="flex items-center">
               <Mail size={16} className="text-sv-green mr-3" />
               <span>contacto@siemprevital.com</span>
             </div>
             <div className="flex items-center">
               <Phone size={16} className="text-sv-green mr-3" />
               <span>+54 9 11 3213 500</span>
             </div>
             <div className="flex items-center">
               <MessageCircle size={16} className="text-sv-green mr-3" />
               <span>+54 9 11 3213 500</span>
             </div>
           </div>
        </div>
      </div>

      {/* Bottom: Logo and Unsubscribe */}
      <div className="bg-gray-100 rounded-lg p-8 flex flex-col md:flex-row items-center justify-between">
         <div className="mb-4 md:mb-0">
            <Logo className="h-12 w-auto" />
         </div>
         
         <button className="bg-sv-green hover:bg-sv-darkGreen text-white text-xs font-bold py-3 px-8 rounded uppercase tracking-wide">
           Desuscribirme
         </button>

         <div className="mt-4 md:mt-0 text-xs text-gray-400">
           Copyright 2025
         </div>
      </div>

    </div>
  </footer>
);