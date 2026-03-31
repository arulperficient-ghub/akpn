import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart.service';
import { CartItem } from '../model/cart-item';
import { OrderPayload, PaymentMethod } from '../model/product';

@Component({
  selector: 'app-cart',
  imports: [
    CommonModule,
    CurrencyPipe,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatRadioModule,
    MatInputModule,
    RouterLink,
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  paymentMethods = Object.values(PaymentMethod).filter(method => method === PaymentMethod.UPI || method === PaymentMethod.QR); // Exclude WALLET if not needed

  selectedMethod = PaymentMethod.UPI;

  upiId = '';
  //upiId = 'kavithapmca@oksbi';
  cardNumber = '';
  walletId = '';

  customerName = '';
  customerEmail = '';
  customerPhone = '';
  customerAddress = '';

  constructor(public cartService: CartService) {}

  get cartItems(): CartItem[] {
    return this.cartService.getItems();
  }

  get totalAmount(): number {
    return this.cartService.getTotalAmount();
  }

  removeItem(item: CartItem) {
    this.cartService.removeItem(item.product.id, item.weight);
  }

  placeOrder() {
    const payload: OrderPayload = {
      items: this.cartItems.map((item) => ({
        productId: String(item.product.id),
        qty: item.quantity,
        price: item.unitPrice,
      })),
      amount: this.totalAmount,
      currency: 'INR',
      customer: {
        name: this.customerName,
        email: this.customerEmail || undefined,
        phone: this.customerPhone || undefined,
        address: this.customerAddress || undefined,
      },
      payment: {
        method: this.selectedMethod,
        upiId: this.selectedMethod === PaymentMethod.UPI ? this.upiId : undefined,
      },
    };

    console.log('Order payload', payload);
    alert('Order placed! Check the console output.');
    this.cartService.clearCart();
  }
}
