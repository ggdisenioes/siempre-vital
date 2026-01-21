import React, { useEffect, useState, useRef } from 'react';
import { backend } from '../services/mockBackend';
import { ContentItem } from '../types';
import { useAuth } from '../App';
import { Lock, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, AlertCircle } from 'lucide-react';

interface Props {
  contentId: string;
}

export const ContentDetail = ({ contentId }: Props) => {
  const [content, setContent] = useState<ContentItem | null>(null);
  const { user, setCurrentPage } = useAuth();
  const [viewerMode, setViewerMode] = useState(false);

  useEffect(() => {
    backend.getContentDetail(contentId).then(setContent).catch(console.error);
  }, [contentId]);

  if (!content) return <div>Cargando...</div>;

  if (viewerMode) {
    return <SecureViewer content={content} onClose={() => setViewerMode(false)} />;
  }

  const isSubscribed = user?.subscriptionStatus === 'ACTIVE';
  const canAccessFull = isSubscribed || user?.role === 'ADMIN' || user?.role === 'MANAGER';

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in">
      <button onClick={() => setCurrentPage('catalog')} className="text-gray-500 hover:text-gray-800 mb-6 flex items-center">
        <ChevronLeft size={16} /> Volver al catálogo
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left Column: Cover */}
        <div className="md:col-span-1">
          <img src={content.coverUrl} alt={content.title} className="w-full rounded-lg shadow-2xl mb-6" />
          
          <div className="bg-gray-50 p-4 rounded-lg border text-sm text-gray-600">
             <div className="flex justify-between py-2 border-b">
               <span>Páginas:</span>
               <span className="font-bold">{content.pageCount}</span>
             </div>
             <div className="flex justify-between py-2 border-b">
               <span>Publicado:</span>
               <span className="font-bold">{content.publishedAt}</span>
             </div>
             <div className="flex justify-between py-2">
               <span>Tipo:</span>
               <span className="font-bold">{content.type}</span>
             </div>
          </div>
        </div>

        {/* Right Column: Info & Actions */}
        <div className="md:col-span-2">
          <div className="mb-2">
            {content.categoryIds.map(cid => (
              <span key={cid} className="inline-block bg-sv-lightPink text-sv-pink text-xs font-bold px-2 py-1 rounded mr-2 mb-2">
                 CATEGORÍA
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{content.title}</h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">{content.fullDescription}</p>

          <div className="bg-white border-2 border-sv-green/20 rounded-xl p-6 shadow-sm">
            {!canAccessFull ? (
              <div className="mb-6">
                <div className="flex items-center text-orange-600 mb-2 font-bold">
                  <AlertCircle size={20} className="mr-2" />
                  Acceso Limitado
                </div>
                <p className="text-gray-600 mb-4">
                  Estás viendo el detalle público. Puedes acceder a una <strong>vista previa de 5 páginas</strong> gratis. 
                  Para leer el contenido completo, suscríbete.
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setViewerMode(true)}
                    className="flex-1 bg-white border-2 border-sv-green text-sv-green font-bold py-3 px-6 rounded-lg hover:bg-green-50 transition-colors"
                  >
                    VER PREVIEW (5 PÁGS)
                  </button>
                  <button 
                     onClick={() => setCurrentPage('pricing')}
                     className="flex-1 bg-sv-red text-white font-bold py-3 px-6 rounded-lg hover:bg-red-600 transition-colors shadow-lg"
                  >
                    SUSCRIBIRME AHORA
                  </button>
                </div>
              </div>
            ) : (
              <div className="mb-6">
                 <div className="flex items-center text-sv-green mb-2 font-bold">
                  <Lock size={20} className="mr-2" />
                  Acceso Premium Habilitado
                </div>
                 <p className="text-gray-600 mb-4">
                  Tu suscripción está activa. Tienes acceso ilimitado a este contenido.
                </p>
                <button 
                  onClick={() => setViewerMode(true)}
                  className="w-full bg-sv-green text-white font-bold py-4 px-6 rounded-lg hover:bg-sv-darkGreen transition-colors shadow-lg text-lg flex justify-center items-center"
                >
                  <span className="mr-2">LEER AHORA</span> <ChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SECURE VIEWER COMPONENT ---

const SecureViewer = ({ content, onClose }: { content: ContentItem, onClose: () => void }) => {
  const [currentPage, setPage] = useState(1);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const [zoom, setZoom] = useState(1);

  // Security restrictions
  const isSubscribed = user?.subscriptionStatus === 'ACTIVE';
  const isInternal = user?.role === 'ADMIN' || user?.role === 'MANAGER';
  const maxPages = (isSubscribed || isInternal) ? content.pageCount : 5;

  useEffect(() => {
    setLoading(true);
    setError(null);
    backend.getContentPages(content.id, currentPage)
      .then(url => {
        setImageUrl(url);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [content.id, currentPage]);

  const handleNext = () => {
    if (currentPage < maxPages) setPage(p => p + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setPage(p => p - 1);
  };

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col h-screen text-white">
      {/* Viewer Header */}
      <div className="h-16 bg-gray-800 flex items-center justify-between px-4 shadow-md">
        <div className="flex items-center">
           <button onClick={onClose} className="text-gray-400 hover:text-white mr-4">
             <ChevronLeft size={24} />
           </button>
           <h3 className="font-bold truncate max-w-xs md:max-w-md">{content.title}</h3>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-700 px-3 py-1 rounded">
             <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}><ZoomOut size={16}/></button>
             <span className="text-xs">{Math.round(zoom * 100)}%</span>
             <button onClick={() => setZoom(z => Math.min(2, z + 0.1))}><ZoomIn size={16}/></button>
          </div>
          <span className="text-sm font-mono">
            {currentPage} / {maxPages} {(!isSubscribed && !isInternal) && <span className="text-orange-400 text-xs">(Preview)</span>}
          </span>
        </div>
      </div>

      {/* Viewer Canvas */}
      <div className="flex-1 overflow-auto flex items-center justify-center p-8 bg-gray-900 relative">
        {loading ? (
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sv-green"></div>
        ) : error ? (
           <div className="text-center max-w-md">
             <div className="bg-red-900/50 p-6 rounded-lg border border-red-500 text-red-100 mb-4">
               <h4 className="font-bold text-lg mb-2">Acceso Restringido</h4>
               <p>{error}</p>
             </div>
             {error.includes('Subscription') && (
               <button className="bg-sv-green px-6 py-2 rounded font-bold hover:bg-green-600">Suscribirse para continuar</button>
             )}
           </div>
        ) : (
          <div 
             className="relative shadow-2xl transition-transform duration-200 ease-out bg-white" 
             style={{ width: `${600 * zoom}px`, minHeight: `${800 * zoom}px` }}
             onContextMenu={(e) => e.preventDefault()} // Disable right click
          >
             {/* The Page Image */}
             {imageUrl && <img src={imageUrl} alt="" className="w-full h-auto pointer-events-none select-none" />}
             
             {/* Security Watermark - Only visible on valid page load */}
             <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 opacity-30 select-none watermark flex items-center justify-center">
               <div className="transform -rotate-45 text-4xl font-bold text-gray-500 whitespace-nowrap">
                  {user ? `${user.email} - ${user.id}` : 'PREVIEW MODE - SIEMPREVITAL'}
               </div>
               {/* Pattern overlay for scraping protection */}
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-10"></div>
             </div>
          </div>
        )}
      </div>

      {/* Viewer Footer Controls */}
      <div className="h-16 bg-gray-800 flex justify-center items-center space-x-8">
        <button 
          onClick={handlePrev} 
          disabled={currentPage === 1}
          className={`p-2 rounded-full ${currentPage === 1 ? 'text-gray-600' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
          <ChevronLeft size={24} />
        </button>
        
        {(!isSubscribed && !isInternal && currentPage === maxPages) ? (
          <button className="bg-sv-pink text-white px-4 py-2 rounded font-bold text-sm animate-pulse">
            Suscríbete para leer más
          </button>
        ) : (
          <span className="text-sm text-gray-400">Página {currentPage}</span>
        )}

        <button 
          onClick={handleNext} 
          disabled={currentPage === maxPages}
          className={`p-2 rounded-full ${currentPage === maxPages ? 'text-gray-600' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
           <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};
