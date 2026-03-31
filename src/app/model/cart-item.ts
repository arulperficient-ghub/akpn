import { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
  weight: number; // selected weight in grams
  unitPrice: number; // price per unit for the selected weight
}

