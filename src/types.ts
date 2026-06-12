export interface Pizza {
  id: string;
  name: string;
  description: string;
  basePrice: number; // Price for individual size
  image: string;
  rating: number;
  tags?: string[];
  ingredients: string[];
}

export type PizzaSize = 'Individual' | 'Mediana' | 'Familiar';
export type PizzaCrust = 'Fina' | 'Clásica' | 'Con Queso';

export interface CartItem {
  id: string; // Unique string for cart item (could combine pizza id + options)
  pizza: Pizza;
  size: PizzaSize;
  crust: PizzaCrust;
  addedIngredients: string[];
  price: number;
  quantity: number;
}

export interface PromoCard {
  id: string;
  title: string;
  description: string;
  badge: string;
  originalPrice: number;
  currentPrice: number;
  pizzaId?: string; // Links to a predefined pizza if applicable
  image: string;
}

export type OrderStatus = 'recibido' | 'preparando' | 'horneando' | 'reparto' | 'entregado';

export interface OrderState {
  items: CartItem[];
  status: OrderStatus;
  estimatedMinutes: number;
  progress: number; // 0 to 100
  address: string;
  phone: string;
  timestamp: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
  platform: 'Google' | 'Trustpilot' | 'App Store';
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
