
export enum UserRole {
  CLIENT = 'CLIENT',
  MODEL = 'MODEL',
  OPERATIONS = 'OPERATIONS',
  ADMIN = 'ADMIN'
}

export enum ServiceStatus {
  REQUESTED = 'REQUESTED',
  WAITING_AVAILABILITY = 'WAITING_AVAILABILITY',
  WAITING_PAYMENT_RELEASE = 'WAITING_PAYMENT_RELEASE',
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  PAYMENT_VALIDATED = 'PAYMENT_VALIDATED',
  WAITING_TRANSPORT = 'WAITING_TRANSPORT',
  TRANSPORT_ASSIGNED = 'TRANSPORT_ASSIGNED',
  MODEL_EN_ROUTE = 'MODEL_EN_ROUTE',
  MODEL_ARRIVED = 'MODEL_ARRIVED',
  CLIENT_RECEIVED = 'CLIENT_RECEIVED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface Model {
  id: string;
  name: string;
  age: number;
  city: string; // Ciudad de ubicación requerida
  description: string;
  services: string[];
  photos: string[]; // Array de 10 fotos (5 obligatorias + 5 opcionales)
  rating: number;
  price: number;
  isAvailable: boolean;
  isActive: boolean; // Para suspender/reactivar
  commissionRate: number;
  phone?: string;
  address?: string;
  registrationDate: string;
  earnings?: {
    day: number;
    week: number;
    month: number;
  };
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  balance: number;
  referralCode?: string;
  referralCount?: number;
  registrationDate: string;
  totalServices: number;
}

export interface ServiceRequest {
  id: string;
  clientId: string;
  clientName?: string;
  modelId: string;
  modelName?: string;
  status: ServiceStatus;
  date: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  totalCost: number;
  comprobanteUrl?: string;
  transportDetails?: string;
  extraHours?: number;
  extraServices?: string[];
}

export interface Message {
  id: string;
  fromId: string;
  toId: string;
  text: string;
  timestamp: string;
}
