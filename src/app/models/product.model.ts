export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  emoji: string;
  description: string;
  tags: string[];
}

export type Category = 'Electronics' | 'Furniture' | 'Accessories' | 'All';