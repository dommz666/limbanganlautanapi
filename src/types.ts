export type ProductCategory = 
  | 'ALL'
  | 'FLARE'
  | 'BOMB SMOKE';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  priceIDR: number;
  status: 'AVAILABLE' | 'LOW STOCK' | 'SOLD OUT';
  description: string;
  imagePackshot: string;
  gallery: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
