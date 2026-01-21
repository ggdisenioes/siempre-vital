import React, { useEffect, useState, useRef } from 'react';
import { backend } from '../services/mockBackend';
import { ContentItem } from '../types';
import { useAuth } from '../App';
import { Lock, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, AlertCircle, FileText } from 'lucide-react';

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
      <button 
        onClick={() => setCurrentPage('catalog')} 
        className="inline-flex items-center text-gray-600 hover:text-sv-green font-bold mb-8 transition-colors group"
      >
        <div className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-full shadow-sm mr-3 group-hover:border-sv-green group-hover:bg-sv-green group-hover:text-white transition-all">
            <ChevronLeft size={20} />
        </div>
        Atrás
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

// --- PDF PAGE COMPONENT (Lazy Loads specific page) ---

interface PDFPageProps {
  contentId: string;
  pageNumber: number;
  zoom: number;
}

const PDFPage: React.FC<PDFPageProps> = ({ contentId, pageNumber, zoom }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    setLoading(true);
    backend.getContentPages(contentId, pageNumber)
      .then(url => {
        setImageUrl(url);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [contentId, pageNumber]);

  return (
    <div 
      className="relative bg-white shadow-lg mb-8 transition-all duration-200"
      style={{ 
        width: `${800 * zoom}px`, 
        minHeight: `${1100 * zoom}px`,
        maxWidth: '100%'
      }}
    >
      {loading ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400">
           <div className="text-center">
             <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-sv-green mx-auto mb-2"></div>
             <span className="text-xs">Cargando página {pageNumber}...</span>
           </div>
        </div>
      ) : (
        <>
          {imageUrl && <img src={imageUrl} alt={`Page ${pageNumber}`} className="w-full h-auto select-none pointer-events-none" />}
          
          {/* Dynamic Watermark */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 opacity-20 select-none flex items-center justify-center">
             <div className="transform -rotate-45 text-2xl font-bold text-gray-400 whitespace-nowrap">
               {user ? `${user.email} • ID:${user.id} • SiempreVital` : 'VISTA PREVIA GRATUITA'}
             </div>
          </div>
          
          {/* Page Number Indicator */}
          <div className="absolute bottom-2 right-4 text-xs text-gray-400 font-mono bg-white/80 px-2 rounded">
            {pageNumber}
          </div>
        </>
      )}
    </div>
  );
};

// --- SECURE VIEWER COMPONENT (Main Layout) ---

const SecureViewer = ({ content, onClose }: { content: ContentItem, onClose: () => void }) => {
  const { user, setCurrentPage } = useAuth();
  const [zoom, setZoom] = useState(0.8);

  // Security Logic: Determine how many pages to show
  const isSubscribed = user?.subscriptionStatus === 'ACTIVE';
  const isInternal = user?.role === 'ADMIN' || user?.role === 'MANAGER';
  
  // If subscribed/admin, show all pages. If not, strictly limit to 5.
  const totalAvailablePages = (isSubscribed || isInternal) ? content.pageCount : 5;
  const isPreview = !isSubscribed && !isInternal;

  // Create array of page numbers to render [1, 2, 3, 4, 5...]
  const pages = Array.from({ length: totalAvailablePages }, (_, i) => i + 1);

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col h-screen text-white">
      {/* Viewer Header */}
      <div className="h-16 bg-gray-800 flex items-center justify-between px-4 shadow-md z-20 shrink-0">
        <div className="flex items-center">
           <button onClick={onClose} className="text-gray-400 hover:text-white mr-4">
             <ChevronLeft size={24} />
           </button>
           <div>
             <h3 className="font-bold truncate max-w-xs md:max-w-md text-sm md:text-base">{content.title}</h3>
             {isPreview && <span className="text-xs text-orange-400 font-mono">MODO VISTA PREVIA (5 PÁGINAS)</span>}
           </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-700 px-3 py-1 rounded">
             <button onClick={() => setZoom(z => Math.max(0.4, z - 0.1))}><ZoomOut size={16}/></button>
             <span className="text-xs w-8 text-center">{Math.round(zoom * 100)}%</span>
             <button onClick={() => setZoom(z => Math.min(1.5, z + 0.1))}><ZoomIn size={16}/></button>
          </div>
        </div>
      </div>

      {/* Viewer Scrollable Canvas */}
      <div className="flex-1 overflow-y-auto bg-gray-900/95 scroll-smooth p-8">
        <div className="flex flex-col items-center min-h-full">
           
           {/* Render Pages */}
           {pages.map(pageNum => (
             <PDFPage 
                key={pageNum} 
                contentId={content.id} 
                pageNumber={pageNum} 
                zoom={zoom} 
             />
           ))}

           {/* Paywall / Subscription Block (Shown at the end of preview) */}
           {isPreview && (
             <div className="max-w-2xl w-full bg-white rounded-lg shadow-2xl overflow-hidden mt-4 mb-20 text-gray-800">
                <div className="bg-gradient-to-r from-sv-pink to-purple-700 p-8 text-white text-center">
                   <Lock size={48} className="mx-auto mb-4 opacity-80" />
                   <h2 className="text-2xl font-bold mb-2">¡Te has quedado sin páginas!</h2>
                   <p className="opacity-90">Este contenido tiene {content.pageCount} páginas en total. Suscríbete para continuar leyendo.</p>
                </div>
                <div className="p-8 text-center space-y-4">
                   <p className="text-gray-600">
                     Accede a este libro y a cientos más por solo <span className="font-bold text-green-600">$9.99/mes</span>.
                   </p>
                   <button 
                     onClick={() => { onClose(); setCurrentPage('pricing'); }}
                     className="bg-sv-green hover:bg-sv-darkGreen text-white font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all"
                   >
                     DESBLOQUEAR CONTENIDO COMPLETO
                   </button>
                   <div className="pt-2">
                     <button onClick={onClose} className="text-sm text-gray-400 hover:text-gray-600 underline">
                       No gracias, volver al catálogo
                     </button>
                   </div>
                </div>
             </div>
           )}

           {/* End of Document Indicator for Full Access */}
           {!isPreview && (
             <div className="text-gray-500 mb-20 mt-4 flex items-center">
               <FileText size={16} className="mr-2" />
               Fin del documento
             </div>
           )}

        </div>
      </div>
    </div>
  );
};