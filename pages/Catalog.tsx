import React, { useState, useEffect } from 'react';
import { backend } from '../services/mockBackend';
import { ContentItem } from '../types';
import { useAuth } from '../App';
import { Search, Filter } from 'lucide-react';
import { CATEGORIES } from '../constants';

export const Catalog = () => {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedContentId, setCurrentPage } = useAuth();
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  useEffect(() => {
    backend.getPublicCatalog().then(data => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.categoryIds.includes(selectedCategory);
    const matchesType = selectedType === 'all' || item.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  if (loading) return <div className="p-20 text-center text-sv-green">Cargando catálogo...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h1 className="text-3xl font-serif font-bold text-gray-800 mb-4 md:mb-0">Nuestra Colección</h1>
        
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar título..." 
              className="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-sv-green w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select 
            className="px-4 py-2 border rounded-full focus:outline-none bg-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Todas las Categorías</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <select 
             className="px-4 py-2 border rounded-full focus:outline-none bg-white"
             value={selectedType}
             onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="all">Todos los Tipos</option>
            <option value="BOOK">Libros</option>
            <option value="MAGAZINE">Revistas</option>
            <option value="EDITION">Ediciones</option>
          </select>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No se encontraron contenidos con esos filtros.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-gray-100"
              onClick={() => {
                setSelectedContentId(item.id);
                setCurrentPage('detail');
              }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img src={item.coverUrl} alt={item.title} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute top-2 right-2">
                   <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${
                     item.type === 'BOOK' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                   }`}>
                     {item.type === 'MAGAZINE' ? 'Revista' : item.type === 'BOOK' ? 'Libro' : 'Edición'}
                   </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 leading-tight mb-2 group-hover:text-sv-pink line-clamp-2">{item.title}</h3>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{item.description}</p>
                <button className="w-full text-center text-xs font-bold text-sv-green border border-sv-green rounded py-1 group-hover:bg-sv-green group-hover:text-white transition-colors">
                  VER CONTENIDO
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};