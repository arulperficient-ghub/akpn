export interface Weight {
    weight: number;
    price: number;    
}

export interface Price {
    id: number;
    pid: number;
    weight: Weight[];
}

export interface Product {
    id: number;
    name: string;
    price: Price;
    description: string;
    imageUrl: string;    
}

export enum PaymentMethod {
  COD = 'COD',
  UPI = 'UPI',
  CARD = 'CARD',
  WALLET = 'WALLET',
  QR = 'QR'
}

export interface OrderPayload {
  items: { productId: string; qty: number; price: number }[];
  amount: number;
  currency: 'INR';
  customer: {
    name: string;
    email?: string;
    phone?: string;
    address?: string;
  };
  payment: {
    method: PaymentMethod;
    upiId?: string;          // For UPI (optional for deep link)
    // For CARD/WALLET, you will pass gateway-specific fields from backend
  };
}
