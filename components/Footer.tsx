import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="font-bold text-2xl text-white">Ecu<span className="text-blue-400">Técnicos</span></span>
            <p className="mt-4 text-gray-400 text-sm">
              La plataforma líder en Ecuador para conectar hogares y empresas con profesionales calificados.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Servicios</h3>
            <ul className="mt-4 space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Aire Acondicionado</a></li>
              <li><a href="#" className="hover:text-white">Plomería</a></li>
              <li><a href="#" className="hover:text-white">Electricidad</a></li>
              <li><a href="#" className="hover:text-white">Computación</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Empresa</h3>
            <ul className="mt-4 space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-white">Seguridad y Confianza</a></li>
              <li><a href="#" className="hover:text-white">Términos y Condiciones</a></li>
              <li><a href="/architecture" className="text-blue-400 hover:text-white">Documentación Técnica</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Síguenos</h3>
            <div className="mt-4 flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter size={20} />
              </a>
            </div>
            <p className="mt-6 text-xs text-gray-500">
              Hecho con ❤️ para Ecuador 🇪🇨
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">&copy; 2024 EcuTécnicos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;