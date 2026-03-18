// data/types.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  features: string[];
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}