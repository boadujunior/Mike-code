export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Smartphones' | 'Accessories' | 'Tablets';
  image: string;
  description: string;
  specs: Record<string, string>;
  rating: number;
  reviews: number;
  isFeatured?: boolean;
  isDeal?: boolean;
  discountPrice?: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
  avatar: string;
}
