import React from 'react';
import { CATEGORIES, MOCK_CONTENT, MOCK_BLOG_POSTS } from '../constants';
import { useAuth } from '../App';
import { BookOpen, CheckCircle, Smile } from 'lucide-react';

export const Home = () => {
  const { setCurrentPage, setSelectedContentId } = useAuth();

  return (
    <div className="animate-fade-in font-sans">
      
      {/* Hero Section */}
      <div className="relative bg-slate-100 overflow-hidden pb-20">
        {/* Background Image Container */}
        <div className="relative h-[500px] w-full">
           <img 
             src="https://images.unsplash.com/photo-1574680096141-1cddd32e0340?q=80&w=2070&auto=format&fit=crop" 
             alt="Pareja entrenando mirando celular" 
             className="w-full h-full object-cover object-center opacity-90"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-slate-50/70 via-transparent to-slate-100/50"></div>
        </div>

        {/* Hero Content Overlay */}
        <div className="absolute top-0 left-0 w-full h-[500px] flex flex-col items-center pt-20">
           <h1 className="text-4xl md:text-6xl font-serif text-gray-800 text-center font-normal leading-tight max-w-3xl drop-shadow-sm mb-8 bg-white/30 backdrop-blur-sm p-4 rounded-xl border border-white/20">
             Los mejores contenidos <br />
             <span className="font-bold text-sv-pink">para sentirte mejor!</span>
           </h1>
           <button 
             onClick={() => setCurrentPage('pricing')}
             className="bg-sv-green hover:bg-sv-darkGreen text-white text-sm font-bold uppercase tracking-widest py-4 px-10 rounded shadow-lg transform transition hover:scale-105"
           >
             Suscribirme
           </button>
        </div>

        {/* Magazine Rack (Overlapping) */}
        <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10">
           <div className="flex flex-wrap justify-center items-end gap-4 md:gap-8">
             {MOCK_CONTENT.slice(0, 5).map((item, index) => (
               <div 
                 key={item.id} 
                 className={`transition-transform duration-300 hover:-translate-y-2 cursor-pointer shadow-xl ${index % 2 === 0 ? 'mb-0' : 'mb-8'}`}
                 style={{ width: '160px' }}
                 onClick={() => {
                  setSelectedContentId(item.id);
                  setCurrentPage('detail');
                }}
               >
                 <img src={item.coverUrl} alt={item.title} className="w-full h-auto rounded-sm border-2 border-white" />
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Benefits Strip */}
      <div className="bg-slate-100 py-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
           <div className="flex items-center justify-center md:justify-start bg-white p-4 rounded shadow-sm">
              <BookOpen className="text-sv-green mr-3" size={24} />
              <span className="text-gray-600 font-medium">Contenido al Instante</span>
           </div>
           <div className="flex items-center justify-center md:justify-start bg-white p-4 rounded shadow-sm">
              <CheckCircle className="text-orange-400 mr-3" size={24} />
              <span className="text-gray-600 font-medium">Suscripción Mensual</span>
           </div>
           <div className="flex items-center justify-center md:justify-start bg-white p-4 rounded shadow-sm">
              <Smile className="text-sv-pink mr-3" size={24} />
              <span className="text-gray-600 font-medium">Satisfaccion Garantizada</span>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Sidebar (Categories) */}
        <div className="lg:col-span-4 space-y-12">
           <div>
             <h3 className="font-bold text-gray-800 text-xl mb-6">Novedades del mes</h3>
             <p className="text-gray-400 text-sm">No posts found!</p>
           </div>
           <div>
             <h3 className="font-bold text-gray-800 text-xl mb-6">Ediciones</h3>
             <p className="text-gray-400 text-sm">No posts found!</p>
           </div>
           <div>
             <h3 className="font-bold text-gray-800 text-xl mb-6">Categorías</h3>
             <div className="space-y-1">
                {CATEGORIES.map(cat => (
                  <div 
                    key={cat.id} 
                    className="relative h-24 overflow-hidden group cursor-pointer"
                    onClick={() => setCurrentPage('catalog')}
                  >
                    <img src={cat.imageUrl} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500" />
                    <div className="absolute inset-0 bg-yellow-100/20"></div>
                    <div className="absolute inset-0 flex items-center justify-end pr-8">
                       <span className="text-2xl font-bold text-gray-800 uppercase tracking-wide drop-shadow-md">{cat.name}</span>
                    </div>
                  </div>
                ))}
             </div>
           </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-8">
           <h2 className="text-2xl font-bold text-gray-800 mb-8 border-b-2 border-gray-100 pb-2 inline-block">Contenido Destacado</h2>
           
           <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
              {MOCK_CONTENT.slice(0, 6).map(item => (
                <div 
                  key={item.id} 
                  className="cursor-pointer group"
                  onClick={() => {
                    setSelectedContentId(item.id);
                    setCurrentPage('detail');
                  }}
                >
                  <img src={item.coverUrl} alt={item.title} className="w-full h-auto shadow-md group-hover:shadow-xl transition-shadow duration-300" />
                </div>
              ))}
           </div>
           
           <div className="text-center">
             <p className="text-sv-green font-serif italic text-lg mb-8">Promoción imperdible</p>
             <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
               <img src="https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=200&h=200&fit=crop" className="w-16 h-16 rounded-full object-cover" alt="User" />
               <p className="max-w-xs text-left">¡Con tu suscripción mensual descarga gratis 2 libros!</p>
             </div>
           </div>
        </div>
      </div>

      {/* CTA Red Strip */}
      <section className="bg-gradient-to-r from-pink-50 to-white py-12 relative overflow-hidden">
         <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
            <div className="mb-8 md:mb-0 text-center md:text-left space-y-4">
               <h3 className="text-2xl font-bold text-gray-800 uppercase tracking-widest">Espíritu Vital</h3>
               <div className="w-full h-px bg-blue-200"></div>
               <h3 className="text-2xl font-bold text-blue-600 uppercase tracking-widest">Cuerpo Vital</h3>
               <div className="w-full h-px bg-pink-200"></div>
               <h3 className="text-2xl font-bold text-gray-800 uppercase tracking-widest">Mente Vital</h3>
            </div>
            
            <div className="flex items-center space-x-4">
               <img src={MOCK_CONTENT[1].coverUrl} className="h-32 shadow-lg transform -rotate-6" alt="Cover" />
               <img src={MOCK_CONTENT[0].coverUrl} className="h-32 shadow-lg transform rotate-6" alt="Cover" />
            </div>

            <div className="mt-8 md:mt-0">
               <button 
                  onClick={() => setCurrentPage('pricing')}
                  className="bg-red-600 hover:bg-red-700 text-white text-xl font-bold py-4 px-8 rounded shadow-lg uppercase"
               >
                 ¡Quiero Suscribirme!
               </button>
            </div>
         </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Blog</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_BLOG_POSTS.slice(0, 2).map(post => (
              <div key={post.id} className="bg-white p-6 shadow-sm border border-gray-100 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-4 leading-tight min-h-[3rem]">{post.title}</h3>
                <p className="text-xs text-gray-400 mb-2">{post.date}</p>
              </div>
            ))}
            
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
               <div className="relative h-48">
                 <img src={MOCK_BLOG_POSTS[2].image} alt="Blog" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               </div>
               <div className="p-6">
                 <h3 className="font-bold text-gray-800 mb-2 text-sm">{MOCK_BLOG_POSTS[2].title}</h3>
                 <p className="text-xs text-gray-400">{MOCK_BLOG_POSTS[2].date}</p>
               </div>
            </div>
          </div>
           
           <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white p-6 shadow-sm border border-gray-100 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-2 leading-tight">{MOCK_BLOG_POSTS[3].title}</h3>
                <p className="text-xs text-gray-400">{MOCK_BLOG_POSTS[3].date}</p>
             </div>
           </div>

        </div>
      </section>
    </div>
  );
};