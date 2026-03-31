import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs'
import { CartItem } from './model/cart-item'
import { Product } from './model/product';

@Injectable({ providedIn: 'root' })
export class CartService {

  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartItems.asObservable();

  addToCart(product: Product, weight: number, unitPrice: number, quantity = 1) {
    const items = this.cartItems.getValue();
    const idx = items.findIndex(
      (i) => i.product.id === product.id && i.weight === weight
    );

    if (idx > -1) {
      const existing = items[idx];
      items[idx] = { ...existing, quantity: existing.quantity + quantity };
    } else {
      items.push({
        product,
        quantity,
        weight,
        unitPrice,
      });
    }

    this.cartItems.next([...items]);
  }

  updateQuantity(productId: number, weight: number, quantity: number) {
    if (quantity <= 0) {
      return this.removeItem(productId, weight);
    }

    const items = this.cartItems.getValue().map((item) =>
      item.product.id === productId && item.weight === weight
        ? { ...item, quantity }
        : item
    );
    this.cartItems.next(items);
  }

  removeItem(productId: number, weight?: number) {
    const items = this.cartItems
      .getValue()
      .filter(
        (i) =>
          i.product.id !== productId ||
          (typeof weight === 'number' && i.weight !== weight)
      );
    this.cartItems.next(items);
  }

  getItems(): CartItem[] {
    return this.cartItems.getValue();
  }

  getTotalAmount(): number {
    return this.cartItems
      .getValue()
      .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  }

  clearCart() {
    this.cartItems.next([]);
  }
}