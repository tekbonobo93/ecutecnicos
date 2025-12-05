import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import { CATEGORIES, CITIES, MOCK_TECHNICIANS } from '../constants';
import TechnicianCard from '../components/TechnicianCard';

const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    // Update state if URL changes directly
    setSelectedCity(searchParams.get('city') || '');
    setSelectedCategory(searchParams.get('category') || '');
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const updateFilters = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const filteredTechnicians = useMemo(() => {
    return MOCK_TECHNICIANS.filter(tech => {
      const matchCity = selectedCity ? tech.city === selectedCity : true;
      const matchCategory = selectedCategory 
        ? tech.categories.some(c => c === selectedCategory) 
        : true;
      const matchQuery = query 
        ? tech.name.toLowerCase().includes(query.toLowerCase()) || 
          tech.description.toLowerCase().includes(query.toLowerCase())
        : true;
      return matchCity && matchCategory && matchQuery;
    });
  }, [selectedCity, selectedCategory, query]);

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <h1 className="text-xl font-bold text-gray-900">Resultados de Búsqueda</h1>
            <div className="flex-grow">
               <input 
                  type="text" 
                  placeholder="Buscar por nombre o palabra clave..." 
                  className="w-full pl-4 pr-4 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    updateFilters('q', e.target.value);
                  }}
                />
            </div>
            <button 
              className="md:hidden flex items-center justify-center gap-2 bg-gray-100 px-4 py-2 rounded text-gray-700"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <Filter size={18} /> Filtros
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`md:w-64 bg-white p-6 rounded-lg shadow-sm h-fit ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
            <div className="flex justify-between items-center md:hidden mb-4">
              <h3 className="font-bold text-lg">Filtros</h3>
              <button onClick={() => setIsFilterOpen(false)}><X size={20} /></button>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Ciudad</h3>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="city" 
                    checked={selectedCity === ''}
                    onChange={() => updateFilters('city', '')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 text-sm">Todas</span>
                </label>
                {CITIES.map(city => (
                  <label key={city} className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="city" 
                      checked={selectedCity === city}
                      onChange={() => updateFilters('city', city)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-700 text-sm">{city}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Categoría</h3>
              <div className="space-y-2">
                 <label className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="category" 
                    checked={selectedCategory === ''}
                    onChange={() => updateFilters('category', '')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 text-sm">Todas</span>
                </label>
                {CATEGORIES.map(cat => (
                  <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={selectedCategory === cat}
                      onChange={() => updateFilters('category', cat)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-700 text-sm">{cat}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Results Grid */}
          <main className="flex-1">
             <div className="mb-4 text-sm text-gray-500">
               Encontrados {filteredTechnicians.length} técnicos
             </div>
             
             {filteredTechnicians.length > 0 ? (
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 {filteredTechnicians.map(tech => (
                   <TechnicianCard key={tech.id} tech={tech} />
                 ))}
               </div>
             ) : (
               <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
                 <p className="text-gray-500 text-lg">No se encontraron técnicos con estos filtros.</p>
                 <button 
                  onClick={() => {
                    updateFilters('city', '');
                    updateFilters('category', '');
                    updateFilters('q', '');
                  }}
                  className="mt-4 text-blue-600 font-medium hover:underline"
                 >
                   Limpiar filtros
                 </button>
               </div>
             )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;