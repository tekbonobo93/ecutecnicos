import React, { useState } from 'react';
import { Search, MapPin, Wrench, Monitor, Zap, Fan, Shield, MoreHorizontal, Star } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { CITIES, CATEGORIES, MOCK_TECHNICIANS } from '../constants';
import TechnicianCard from '../components/TechnicianCard';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [searchCity, setSearchCity] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?city=${searchCity}&q=${searchQuery}`);
  };

  const categories = [
    { name: 'Aire Acondicionado', icon: Fan, color: 'text-blue-500', bg: 'bg-blue-100' },
    { name: 'Electricidad', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100' },
    { name: 'Plomería', icon: Wrench, color: 'text-gray-500', bg: 'bg-gray-100' },
    { name: 'Computación', icon: Monitor, color: 'text-purple-500', bg: 'bg-purple-100' },
    { name: 'Seguridad', icon: Shield, color: 'text-green-500', bg: 'bg-green-100' },
    { name: 'Ver Todos', icon: MoreHorizontal, color: 'text-indigo-500', bg: 'bg-indigo-100' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Expertos de confianza en Ecuador
          </h1>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Encuentra y contrata técnicos calificados para tu hogar o empresa. Desde Quito hasta Guayaquil, cubrimos tus necesidades.
          </p>

          <div className="max-w-3xl mx-auto bg-white rounded-lg p-2 shadow-lg">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2">
              <div className="relative flex-grow md:w-1/3">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                <select 
                  className="w-full pl-10 pr-4 py-3 rounded-md border-none focus:ring-2 focus:ring-blue-500 text-gray-700 bg-gray-50"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                >
                  <option value="">Toda ciudad</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="relative flex-grow md:w-1/3">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="¿Qué servicio buscas? (ej. Aire)" 
                  className="w-full pl-10 pr-4 py-3 rounded-md border-none focus:ring-2 focus:ring-blue-500 text-gray-700 bg-gray-50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold transition-colors">
                Buscar
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Categorías Populares</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              onClick={() => navigate(`/search?category=${cat.name === 'Ver Todos' ? '' : cat.name}`)}
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-blue-200 group"
            >
              <div className={`p-4 rounded-full mb-3 ${cat.bg} group-hover:scale-110 transition-transform`}>
                <cat.icon className={cat.color} size={28} />
              </div>
              <span className="font-medium text-gray-700 text-sm text-center">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Technicians */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Técnicos Destacados</h2>
              <p className="text-gray-500 mt-1">Profesionales con mejores calificaciones esta semana</p>
            </div>
            <Link to="/search" className="text-blue-600 font-medium hover:text-blue-800">Ver todos &rarr;</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_TECHNICIANS.slice(0, 3).map(tech => (
              <TechnicianCard key={tech.id} tech={tech} />
            ))}
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Verificados y Seguros</h3>
              <p className="text-gray-600">Revisamos antecedentes judiciales y referencias de cada técnico.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cobertura Nacional</h3>
              <p className="text-gray-600">Profesionales disponibles en las 24 provincias del Ecuador.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-600">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Calidad Garantizada</h3>
              <p className="text-gray-600">Lee reseñas reales de otros usuarios antes de contratar.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;