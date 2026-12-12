export type ProductCategory =
  | 'Kostyum va Pijak'
  | "Ko'ylak"
  | 'Shim'
  | 'Poyabzal'
  | 'Aksessuar';

export type FitStyle = 'Slim fit' | 'Classic' | 'Oversize';

export type OccasionType = 'Ofis' | 'Kundalik' | "To'y/Bazm" | 'Sport';

export type SeasonType = 'Bahor-Yoz' | 'Kuz-Qish' | 'Barcha fasllar';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  priceUZS: number;
  fabric: string;
  fit: FitStyle;
  occasions: OccasionType[];
  seasons: SeasonType[];
  sizes: string[];
  color: string;
  swatchHex: string;
  image: string | null;
  garmentSilhouette: 'suit' | 'shirt' | 'trousers' | 'shoes' | 'accessories' | 'knitwear' | 'coat';
  description: string;
  stylingNote: string;
  pairWithIds: string[];
  stockTag?: string;
}

export interface StoreInfo {
  name: string;
  address: string;
  hours: string;
  delivery: string;
  payment: string;
  contact: string;
}

export interface CustomerProfile {
  heightCm: number;
  weightKg: number;
  occasion: OccasionType | '';
  season: SeasonType | '';
  fit: FitStyle;
}

export interface SizeRecommendation {
  intl: 'S' | 'M' | 'L' | 'XL' | 'XXL';
  numeric: 46 | 48 | 50 | 52 | 54;
  label: string;
  chestCm: string;
  waistCm: string;
  note: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendedProductIds?: string[];
  detectedSize?: string | null;
  quickReplies?: string[];
  timestamp: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export type PaymentMethod = 'Naqd' | 'Click' | 'Payme' | 'Uzum Nasiya';

export type DeliveryMethod = 'Toshkent (2 soat)' | 'Viloyatlar (1-2 kun)' | "Do'kondan olib ketish";

export interface OrderReceipt {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  deliveryMethod: DeliveryMethod;
  items: { name: string; size: string; quantity: number; priceUZS: number }[];
  totalUZS: number;
  createdAt: string;
  estimatedDelivery: string;
}
