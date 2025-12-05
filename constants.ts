import { City, ServiceCategory, Technician, UserRole } from "./types";

export const CITIES = Object.values(City);
export const CATEGORIES = Object.values(ServiceCategory);

export const MOCK_TECHNICIANS: Technician[] = [
  {
    id: '1',
    name: 'Roberto Gómez',
    role: UserRole.FREELANCE,
    categories: [ServiceCategory.AC, ServiceCategory.APPLIANCES],
    city: City.GUAYAQUIL,
    rating: 4.8,
    reviewCount: 24,
    priceEstimate: '$25 / visita',
    description: 'Técnico certificado en refrigeración con 10 años de experiencia. Especialista en Samsung y LG.',
    verified: true,
    yearsExperience: 10,
    imageUrl: 'https://picsum.photos/200/200?random=1',
    reviews: [
      { id: 'r1', authorName: 'María P.', rating: 5, comment: 'Excelente servicio, muy puntual.', date: '2023-10-15' },
      { id: 'r2', authorName: 'Juan C.', rating: 4, comment: 'Buen trabajo, aunque demoró un poco en llegar.', date: '2023-09-20' }
    ]
  },
  {
    id: '2',
    name: 'ServiHogar Ecuador S.A.',
    role: UserRole.COMPANY,
    categories: [ServiceCategory.PLUMBING, ServiceCategory.ELECTRICITY, ServiceCategory.AC],
    city: City.QUITO,
    rating: 4.5,
    reviewCount: 156,
    priceEstimate: '$30 - $80',
    description: 'Empresa líder en mantenimiento del hogar. Factura autorizada SRI. Garantía de 3 meses en todos los trabajos.',
    verified: true,
    yearsExperience: 15,
    imageUrl: 'https://picsum.photos/200/200?random=2',
    reviews: [
      { id: 'r3', authorName: 'Carlos D.', rating: 5, comment: 'Me salvaron de una fuga de agua en domingo.', date: '2023-11-01' }
    ]
  },
  {
    id: '3',
    name: 'TecniPc Soluciones',
    role: UserRole.FREELANCE,
    categories: [ServiceCategory.COMPUTING, ServiceCategory.SECURITY],
    city: City.CUENCA,
    rating: 4.9,
    reviewCount: 42,
    priceEstimate: '$20 / hora',
    description: 'Reparación de laptops, instalación de cámaras de seguridad y cableado estructurado.',
    verified: true,
    yearsExperience: 6,
    imageUrl: 'https://picsum.photos/200/200?random=3',
    reviews: []
  },
  {
    id: '4',
    name: 'Electricidad Segura',
    role: UserRole.FREELANCE,
    categories: [ServiceCategory.ELECTRICITY],
    city: City.QUITO,
    rating: 3.8,
    reviewCount: 10,
    priceEstimate: '$15 / punto',
    description: 'Instalaciones eléctricas residenciales e industriales. Emergencias 24/7.',
    verified: false,
    yearsExperience: 3,
    imageUrl: 'https://picsum.photos/200/200?random=4',
    reviews: []
  },
   {
    id: '5',
    name: 'ClimaFresco Pro',
    role: UserRole.COMPANY,
    categories: [ServiceCategory.AC],
    city: City.MANTA,
    rating: 4.7,
    reviewCount: 89,
    priceEstimate: '$40 mantenimiento',
    description: 'Especialistas en aire acondicionado para la costa. Mantenimiento preventivo y correctivo.',
    verified: true,
    yearsExperience: 8,
    imageUrl: 'https://picsum.photos/200/200?random=5',
    reviews: []
  }
];