export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'user' | 'admin';
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category_id: string;
  price: number;
  image_url?: string;
  created_at?: string;
  category?: Category;
}

export interface Favorite {
  id: string;
  user_id: string;
  product_id: string;
  product?: Product;
}

export interface Order {
  id: string;
  product_id: string;
  user_id: string;
  timestamp: string;
  product?: Product;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

export interface ProductFilters {
  search?: string;
  category_id?: string;
  minPrice?: number;
  maxPrice?: number;
}
