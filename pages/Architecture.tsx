import React from 'react';
import { Database, Server, Smartphone, Layers, DollarSign, Map } from 'lucide-react';

const Architecture: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Documentación de Arquitectura</h1>
          <p className="mt-4 text-xl text-gray-600">Diseño técnico para EcuTécnicos (Web + Android)</p>
        </div>

        <div className="space-y-12">
          {/* Section 1: Overview */}
          <section className="bg-white rounded-xl shadow-sm p-8 border-l-4 border-blue-600">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <Layers className="text-blue-600" /> Descripción General
            </h2>
            <p className="text-gray-700 mb-4">
              Plataforma tipo "Marketplace" enfocada en Ecuador para conectar clientes con técnicos (freelance y empresas).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold text-blue-800">Cliente Final</h3>
                <p className="text-sm text-blue-600">Busca, compara y contrata servicios.</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold text-green-800">Freelance</h3>
                <p className="text-sm text-green-600">Técnico independiente verificado.</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-bold text-purple-800">Empresa</h3>
                <p className="text-sm text-purple-600">Gestión de múltiples servicios.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-bold text-gray-800">Admin</h3>
                <p className="text-sm text-gray-600">Moderación y gestión global.</p>
              </div>
            </div>
          </section>

          {/* Section 2: Tech Stack */}
          <section className="bg-white rounded-xl shadow-sm p-8 border-l-4 border-indigo-600">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Server className="text-indigo-600" /> Arquitectura Técnica Sugerida
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold border-b pb-2 mb-3">Backend (API REST)</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li><strong>Runtime:</strong> Node.js</li>
                  <li><strong>Framework:</strong> NestJS (Arquitectura modular, escalable, TypeScript nativo).</li>
                  <li><strong>Auth:</strong> JWT con Roles (Guardias en NestJS).</li>
                  <li><strong>Base de Datos:</strong> PostgreSQL (Relacional robusta).</li>
                  <li><strong>ORM:</strong> Prisma o TypeORM.</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold border-b pb-2 mb-3">Frontend & Móvil</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li><strong>Web:</strong> React (Vite) + Tailwind CSS + React Query.</li>
                  <li><strong>Android:</strong> React Native (Permite reutilizar lógica de React y desplegar a iOS a futuro fácilmente).</li>
                  <li><strong>Mapas:</strong> Google Maps API o Mapbox (para geolocalización de técnicos).</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
               <h3 className="text-lg font-bold mb-3">Infraestructura</h3>
               <p className="text-gray-700">
                 Dockerización de servicios (API, DB, Redis para cache). Despliegue inicial sugerido en <strong>AWS (EC2 + RDS)</strong> o <strong>Railway/Render</strong> para MVP rápido.
               </p>
            </div>
          </section>

          {/* Section 3: Data Model */}
          <section className="bg-white rounded-xl shadow-sm p-8 border-l-4 border-yellow-600">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Database className="text-yellow-600" /> Modelado de Datos (PostgreSQL)
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left text-gray-700">
                <thead className="bg-gray-50 text-gray-900 font-bold">
                  <tr>
                    <th className="px-4 py-2">Tabla</th>
                    <th className="px-4 py-2">Campos Principales</th>
                    <th className="px-4 py-2">Relaciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-2 font-mono text-blue-600 font-bold">users</td>
                    <td className="px-4 py-2">id, email, password_hash, phone, role, is_active</td>
                    <td className="px-4 py-2">PK: id</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-mono text-blue-600 font-bold">technicians</td>
                    <td className="px-4 py-2">user_id, bio, city, years_exp, is_verified, id_card_img</td>
                    <td className="px-4 py-2">FK: user_id -&gt; users</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-mono text-blue-600 font-bold">services</td>
                    <td className="px-4 py-2">id, technician_id, category_id, name, base_price</td>
                    <td className="px-4 py-2">FK: technician_id</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-mono text-blue-600 font-bold">service_requests</td>
                    <td className="px-4 py-2">id, client_id, tech_id, status, scheduled_date, description</td>
                    <td className="px-4 py-2">Link between Client and Tech</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-mono text-blue-600 font-bold">reviews</td>
                    <td className="px-4 py-2">id, request_id, rating (1-5), comment, created_at</td>
                    <td className="px-4 py-2">Linked to completed request</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Roadmap */}
          <section className="bg-white rounded-xl shadow-sm p-8 border-l-4 border-green-600">
             <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Map className="text-green-600" /> Roadmap de Desarrollo
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600 shrink-0">1</div>
                <div>
                  <h3 className="font-bold text-lg">Fase 1: MVP (Mes 1-2)</h3>
                  <p className="text-gray-600">Registro básico, Catálogo de técnicos por ciudad, Perfil simple, Solicitud de contacto (sin pago online), Admin básico.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600 shrink-0">2</div>
                <div>
                  <h3 className="font-bold text-lg">Fase 2: Interacción (Mes 3-4)</h3>
                  <p className="text-gray-600">Chat interno en tiempo real (Socket.io), Verificación documental (Cédula/RUC), App Android Beta.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600 shrink-0">3</div>
                <div>
                  <h3 className="font-bold text-lg">Fase 3: Monetización (Mes 5+)</h3>
                  <p className="text-gray-600">Pasarela de pagos (Kushki/Payphone), Suscripciones Premium para técnicos, App iOS.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Monetization */}
           <section className="bg-white rounded-xl shadow-sm p-8 border-l-4 border-pink-600">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <DollarSign className="text-pink-600" /> Estrategia de Monetización
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="border p-4 rounded-lg">
                 <h4 className="font-bold text-gray-800 mb-2">Modelo Freemium</h4>
                 <p className="text-sm text-gray-600">Técnicos gratis (1 servicio, sin visibilidad alta). Planes Pro ($5-10/mes) para ilimitados servicios y distintivo "Pro".</p>
               </div>
               <div className="border p-4 rounded-lg">
                 <h4 className="font-bold text-gray-800 mb-2">Comisión (Futuro)</h4>
                 <p className="text-sm text-gray-600">Cobrar 5-10% sobre servicios pagados a través de la app (requiere alta confianza).</p>
               </div>
               <div className="border p-4 rounded-lg">
                 <h4 className="font-bold text-gray-800 mb-2">Leads / Contactos</h4>
                 <p className="text-sm text-gray-600">Cobrar una pequeña tarifa ($1) al técnico por desbloquear el teléfono de un cliente potencial.</p>
               </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Architecture;