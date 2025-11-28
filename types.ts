export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  features: string[];
  isNew?: boolean;
  colors?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedPower: string;
  selectedColor?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
}

export enum PaymentMethod {
  CARD = 'CARD',
  UPI = 'UPI',
  COD = 'COD'
}
