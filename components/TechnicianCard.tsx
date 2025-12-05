import React from 'react';
import { Star, ShieldCheck, MapPin, Building2, User } from 'lucide-react';
import { Technician, UserRole } from '../types';
import { Link } from 'react-router-dom';

interface Props {
  tech: Technician;
}

const TechnicianCard: React.FC<Props> = ({ tech }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col h-full">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start">
          <div className="flex gap-4">
            <img 
              src={tech.imageUrl} 
              alt={tech.name} 
              className="w-16 h-16 rounded-full object-cover border-2 border-gray-100"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900 text-lg">{tech.name}</h3>
                {tech.verified && (
                  <ShieldCheck size={18} className="text-blue-500" aria-label="Verificado" />
                )}
              </div>
              
              <div className="flex items-center text-sm text-gray-500 mt-1">
                {tech.role === UserRole.COMPANY ? (
                  <Building2 size={14} className="mr-1" />
                ) : (
                  <User size={14} className="mr-1" />
                )}
                <span className="capitalize">{tech.role === UserRole.COMPANY ? 'Empresa' : 'Freelance'}</span>
                <span className="mx-2">•</span>
                <MapPin size={14} className="mr-1" />
                <span>{tech.city}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end">
            <div className="flex items-center bg-yellow-50 px-2 py-1 rounded text-yellow-700 font-bold text-sm">
              <Star size={14} className="fill-yellow-500 text-yellow-500 mr-1" />
              {tech.rating}
            </div>
            <span className="text-xs text-gray-400 mt-1">{tech.reviewCount} reseñas</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {tech.categories.map((cat, idx) => (
              <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                {cat}
              </span>
            ))}
          </div>
          <p className="text-gray-600 text-sm line-clamp-2">{tech.description}</p>
        </div>
      </div>

      <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-between">
        <div>
           <span className="text-xs text-gray-500 uppercase font-semibold">Estimado</span>
           <p className="font-medium text-gray-900">{tech.priceEstimate}</p>
        </div>
        <Link 
          to={`/technician/${tech.id}`}
          className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Ver Perfil
        </Link>
      </div>
    </div>
  );
};

export default TechnicianCard;