export type GearCategory =
  | 'Kameralar'
  | 'Obyektivlar'
  | 'Dron va Stabilizator'
  | 'Chiroq va Audio'
  | 'Komplektatsiya';

export type ShootingPurpose =
  | "To'y va tadbirlar"
  | 'YouTube / Reels'
  | 'Sayohat'
  | 'Studiya foto'
  | "Boshlang'ich";

export type ShootingDirection = 'Foto' | 'Video' | 'Foto + Video';

export type GearCondition = 'Yangi (Korobka)' | 'B/U (Kam probeg)';

export interface GearProduct {
  id: string;
  name: string;
  brand: 'Sony' | 'Canon' | 'Nikon' | 'Fujifilm' | 'DJI' | 'Godox' | 'SanDisk / Sony';
  category: GearCategory;
  priceUSD: number;
  priceUZS: number;
  condition: GearCondition;
  shutterCount?: string;
  warranty: string;
  sensorOrType: string;
  videoSpec: string;
  autofocusSpec: string;
  stabilizationSpec: string;
  idealFor: string;
  purposes: ShootingPurpose[];
  directions: ShootingDirection[];
  threePillars: {
    sensorQuality: string;
    videoCapability: string;
    idealUser: string;
  };
  image: string | null;
  schematicType: 'mirrorless' | 'lens' | 'gimbal' | 'light' | 'kit';
  kitWithIds: string[];
  tag?: string;
}

export interface StoreInfo {
  name: string;
  assortment: string;
  services: string;
  address: string;
  hours: string;
  delivery: string;
  payment: string;
  contact: string;
}

export interface GearRequirementProfile {
  purpose: ShootingPurpose | '';
  direction: ShootingDirection;
  budgetUSD: number;
  conditionPref: 'Barchasi' | 'Yangi (Korobka)' | 'B/U (Kam probeg)';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendedProductIds?: string[];
  comparisonProductIds?: string[];
  quickReplies?: string[];
  timestamp: string;
}

export interface CartItem {
  product: GearProduct;
  packageOption: string;
  quantity: number;
}

export type PaymentMethod = 'Naqd' | 'Click' | 'Payme' | 'Uzum Nasiya' | 'Perechisleniye';

export type DeliveryMethod =
  | 'Toshkent (Bepul kuryer)'
  | "Viloyatlar (Sug'urtalangan pochta 1-2 kun)"
  | "Do'kondan olib ketish";

export interface OrderReceipt {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  deliveryMethod: DeliveryMethod;
  items: { name: string; packageOption: string; quantity: number; priceUSD: number; priceUZS: number }[];
  totalUSD: number;
  totalUZS: number;
  createdAt: string;
  estimatedDelivery: string;
}
