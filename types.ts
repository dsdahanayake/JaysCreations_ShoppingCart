export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'invitation' | 'save-the-date' | 'thank-you' | 'place-card';
  image: string;
  description: string;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  isCustom?: boolean;
  customMessage?: string;
}

export type Tone = 'romantic' | 'formal' | 'witty' | 'minimalist' | 'poetic';

export interface AIWordingRequest {
  type: 'vows' | 'invitation' | 'thank-you' | 'toast';
  recipientName?: string;
  senderName?: string;
  tone: Tone;
  keyDetails: string;
}

export interface AIWordingResponse {
  suggestion: string;
}

export type OrderStatus = 'placed' | 'processing' | 'shipped' | 'delivered';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  trackingNumber?: string;
  estimatedDelivery: string;
}

export type CurrencyCode = string;