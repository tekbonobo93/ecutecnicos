import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, CheckCircle, Shield, Clock, Calendar, Send } from 'lucide-react';
import { MOCK_TECHNICIANS } from '../constants';
import { UserRole } from '../types';

const TechnicianProfile: React.FC = () => {
  const { id } = useParams();
  const tech = MOCK_TECHNICIANS.find(t => t.id === id);
  const [showBooking, setShowBooking] = useState(false);

  if (!tech) {
    return <div className="p-10 text-center">Técnico no encontrado <Link to="/" className="text-blue-500">Volver</Link></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="bg-white shadow-sm border-b">
         <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <img 
                src={tech.imageUrl} 
                alt={tech.name} 
                className="w-32 h-32 rounded-lg object-cover border-4 border-gray-100 shadow-sm"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl font-bold text-gray-900">{tech.name}</h1>
                  {tech.verified && (
                    <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                      <Shield size={14} /> Verificado
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-4 text-gray-500 mt-2 mb-4">
                  <span className="flex items-center gap-1"><MapPin size={18} /> {tech.city}</span>
                  <span className="flex items-center gap-1">{tech.role === UserRole.COMPANY ? 'Empresa' : 'Freelance'}</span>
                  <span className="flex items-center gap-1"><Clock size={18} /> {tech.yearsExperience} años exp.</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {tech.categories.map(cat => (
                    <span key={cat} className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-sm font-medium">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end min-w-[200px] gap-3">
                 <div className="text-center md:text-right">
                   <div className="flex items-center justify-center md:justify-end gap-2 text-yellow-500 text-2xl font-bold">
                     <Star className="fill-current" /> {tech.rating}
                   </div>
                   <span className="text-gray-400 text-sm">{tech.reviewCount} evaluaciones</span>
                 </div>
                 <div className="text-center md:text-right">
                   <span className="block text-xs text-gray-500 uppercase">Precio Estimado</span>
                   <span className="block text-xl font-semibold text-gray-900">{tech.priceEstimate}</span>
                 </div>
              </div>
            </div>
         </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Info & Reviews */}
        <div className="md:col-span-2 space-y-6">
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold mb-4">Sobre {tech.name}</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {tech.description}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
               <div className="flex items-center gap-2 text-gray-600">
                 <CheckCircle size={18} className="text-green-500" /> Antecedentes Revisados
               </div>
               <div className="flex items-center gap-2 text-gray-600">
                 <CheckCircle size={18} className="text-green-500" /> Identidad Confirmada
               </div>
               <div className="flex items-center gap-2 text-gray-600">
                 <CheckCircle size={18} className="text-green-500" /> Métodos de Pago Locales
               </div>
            </div>
          </section>

          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold mb-6">Reseñas de Clientes</h2>
            {tech.reviews.length > 0 ? (
              <div className="space-y-6">
                {tech.reviews.map(review => (
                  <div key={review.id} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-900">{review.authorName}</span>
                      <span className="text-sm text-gray-400">{review.date}</span>
                    </div>
                    <div className="flex text-yellow-400 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < review.rating ? "fill-current" : "text-gray-300"} />
                      ))}
                    </div>
                    <p className="text-gray-600 italic">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">Este técnico aún no tiene reseñas detalladas.</p>
            )}
          </section>
        </div>

        {/* Right Column: CTA */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4 text-center">Contactar Servicio</h3>
            {!showBooking ? (
              <div className="space-y-3">
                 <button 
                  onClick={() => setShowBooking(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Calendar size={20} /> Solicitar Cita
                </button>
                <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <Send size={20} /> Chat Directo
                </button>
                <p className="text-xs text-center text-gray-400 mt-4">
                  Tus datos están protegidos. No cobramos comisión por contacto.
                </p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tu Problema</label>
                    <textarea 
                      className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border" 
                      rows={3} 
                      placeholder="Describe brevemente qué necesitas..."
                    />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Fecha Preferida</label>
                     <input type="date" className="w-full border-gray-300 rounded-md shadow-sm p-2 border" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="bg-blue-600 text-white py-2 rounded font-medium">Enviar</button>
                    <button 
                      type="button"
                      onClick={() => setShowBooking(false)} 
                      className="bg-gray-200 text-gray-700 py-2 rounded font-medium"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicianProfile;