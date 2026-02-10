
import { Model } from './types';

export const APP_NAME = "MARTEL";
export const APP_SUBTITLE = "MODEL AGENCY";
export const TAGLINE_EN = "GOOD GIRLS GOOD TIMES";
export const TAGLINE_ES = "GOOD GIRLS GOOD TIMES";

export const SERVICE_POLICIES = {
  GENERAL: "MARTEL MODEL AGENCY deslinda a la empresa de cualquier eventualidad durante el servicio. La modelo gestiona su disponibilidad, operaciones valida y confirma.",
  CANCELLATION: "En caso de cancelación se debe validar el motivo. Devoluciones procesadas como saldo a favor en primera instancia (15 días para devolución monetaria si aplica).",
  REFUND_POLICY: "Si no se permite el acceso a la acompañante al sitio convenido, no hay devolución. El servicio se cobra al 100%. No se permiten traslados a otros sitios sin pago adicional.",
  PAYMENT: "Confirmando arribo: el 100% del servicio debe cubrirse antes de que la modelo descienda del vehículo.",
  TIPS: "Las propinas son decisión del cliente en efectivo y no son responsabilidad de la agencia.",
  REWARDS: "Recomienda a 5 personas y obtén 1 hora gratis. Quejas justificadas pueden generar bonos de $500 en saldo a favor.",
  MONITORING: "Monitoreo GPS obligatorio durante todo el traslado y servicio para seguridad de ambas partes."
};

export const MANDATORY_PHOTOS = [
  { id: 'face', label: 'Rostro de Frente', template: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop' },
  { id: 'full_body', label: 'Cuerpo Completo de Frente', template: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop' },
  { id: 'back_turn', label: 'De Espaldas Volteando al Frente', template: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?w=400&h=500&fit=crop' },
  { id: 'swimsuit', label: 'Traje de Baño', template: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=400&h=500&fit=crop' },
  { id: 'short_dress', label: 'Vestido Corto', template: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop' }
];

export const OPTIONAL_PHOTOS = [
  { id: 'opt_1', label: 'Opcional 1' },
  { id: 'opt_2', label: 'Opcional 2' },
  { id: 'opt_3', label: 'Opcional 3' },
  { id: 'opt_4', label: 'Opcional 4' },
  { id: 'opt_5', label: 'Opcional 5' }
];

export const AVAILABLE_SERVICES = [
  "Acompañante VIP",
  "Cena Romántica",
  "Fiesta/Evento",
  "Live Chat (15 min)",
  "Live Chat (30 min)",
  "Servicio Sexual (Único)",
  "Servicio Sexual (Agregado)",
  "Masaje Relax",
  "Turismo Guiado",
  "Platicar en el Parque",
  "Cambio de Locación"
];

const names = ["Sofia", "Valentina", "Camila", "Elena", "Isabella", "Mariana", "Renata", "Lucia", "Gabriela", "Victoria", "Natalia", "Paola", "Ximena", "Andrea", "Daniela", "Fernanda", "Alejandra", "Regina", "Montserrat", "Paulina"];
const cities = ["CDMX", "Monterrey", "Guadalajara", "Cancún", "Querétaro", "Puebla", "Tijuana", "Mérida", "Toluca", "Leon"];

const basePhotos = [
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
];

export const MOCK_CATALOG_MODELS: Model[] = Array.from({ length: 20 }, (_, i) => ({
  id: `model-${i + 1}`,
  name: names[i % names.length],
  age: 18 + (i % 12),
  city: cities[i % cities.length],
  description: "Perfil elegante con excelente conversación y discreción total. Me gusta pasar tiempo de calidad y conocer gente nueva en ambientes exclusivos.",
  services: [
    AVAILABLE_SERVICES[i % 3], 
    AVAILABLE_SERVICES[(i + 4) % 11], 
    AVAILABLE_SERVICES[5]
  ],
  photos: Array(10).fill(`${basePhotos[i % basePhotos.length]}?w=600&h=800&fit=crop`),
  rating: 4.2 + (Math.random() * 0.8),
  price: 1500 + (i * 150),
  isAvailable: true,
  isActive: true,
  commissionRate: 0.3,
  registrationDate: '2023-01-01',
  phone: `+52 55 ${10000000 + i}`,
  address: `Calle Falsa ${i + 123}, Col. Centro`
}));
