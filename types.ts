export enum UserRole {
  CLIENT = 'CLIENT',
  FREELANCE = 'FREELANCE',
  COMPANY = 'COMPANY',
  ADMIN = 'ADMIN'
}

export enum ServiceCategory {
  AC = 'Aire Acondicionado',
  APPLIANCES = 'Línea Blanca',
  COMPUTING = 'Computadoras y Redes',
  SECURITY = 'CCTV / Seguridad',
  ELECTRICITY = 'Electricidad',
  PLUMBING = 'Plomería',
  OTHER = 'Otros'
}

export enum City {
  QUITO = 'Quito',
  GUAYAQUIL = 'Guayaquil',
  CUENCA = 'Cuenca',
  MANTA = 'Manta',
  AMBATO = 'Ambato'
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Technician {
  id: string;
  name: string;
  role: UserRole.FREELANCE | UserRole.COMPANY;
  categories: ServiceCategory[];
  city: City;
  rating: number;
  reviewCount: number;
  priceEstimate: string; // e.g., "$20 - $50"
  description: string;
  verified: boolean;
  imageUrl: string;
  reviews: Review[];
  yearsExperience: number;
}

export interface SearchFilters {
  category?: ServiceCategory;
  city?: City;
  query?: string;
}