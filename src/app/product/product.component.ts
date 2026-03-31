import { ChangeDetectionStrategy,Component, OnInit, signal, viewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {FormsModule, FormControl, ReactiveFormsModule} from '@angular/forms';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import {MatIconModule} from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { CartService } from '../cart.service';
import { Product } from '../model/product';


@Component({
  selector: 'app-product.component',
  imports: [CommonModule,CurrencyPipe,MatCardModule,MatInputModule,MatSelectModule,
    MatCheckboxModule,MatExpansionModule,MatIconModule,FormsModule,ReactiveFormsModule
  ],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComponent implements OnInit{

  // An array to hold the product data
  products: Product[] = [
    { id: 1, name: 'Parupu Idly Podi', price: {id: 1,pid:1,weight:[{weight:50,price:50},{weight:100,price:100},{weight:250,price:250},{weight:500,price:500},{weight:1000,price:1000}]},
       description: 'Parupu Idly Podi', imageUrl: 'parupu.jpeg' },
    { id: 2, name: 'Garlic Idly Podi', price: {id: 2,pid:2,weight:[{weight:50,price:60},{weight:100,price:120},{weight:250,price:290},{weight:500,price:580},{weight:1000,price:1150}]}, 
      description: 'Garlic Idly Podi', imageUrl: 'idli-podi.jpg' },
    { id: 3, name: 'Murungai Idly Podi', price: {id: 3,pid:3,weight:[{weight:50,price:65},{weight:100,price:130},{weight:250,price:310},{weight:500,price:625},{weight:1000,price:1250}]}, 
      description: 'Murungai Idly Podi', imageUrl: 'murungai.jpeg' },
    { id: 4, name: 'Curry Leave Idly Podi', price: {id: 4,pid:4,weight:[{weight:50,price:65},{weight:100,price:130},{weight:250,price:310},{weight:500,price:625},{weight:1000,price:1250}]}, 
      description: 'Curry Leave Idly Podi', imageUrl: 'curry.jpg' },
    { id: 5, name: 'Pirandai Idly Podi', price: {id: 5,pid:5,weight:[{weight:50,price:65},{weight:100,price:130},{weight:250,price:310},{weight:500,price:625},{weight:1000,price:1250}]}, 
      description: 'Pirandai Idly Podi', imageUrl: 'pirandai.jpeg' },
    { id: 6, name: 'Mudakathan Idly Podi', price: {id: 6,pid:6,weight:[{weight:50,price:65},{weight:100,price:130},{weight:250,price:310},{weight:500,price:625},{weight:1000,price:1250}]}, 
      description: 'Mudakathan Idly Podi', imageUrl: 'mudakathan.jpg' }
  ];

  accordion = viewChild.required(MatAccordion);
  readonly panelOpenState = signal(false);
  filteredProduct: Product[] = [];
  stock:boolean = false;
  unstock:boolean = false;
  prices = new FormControl('');
  priceList = [50,100,250,500,1000];

  selectedWeight: Record<number, number> = {};
  selectedQty: Record<number, number> = {};

  constructor(private cartService: CartService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    console.log("Product Init");
    this.products.forEach((product) => {
      this.selectedWeight[product.id] = product.price.weight[0]?.weight ?? 0;
      this.selectedQty[product.id] = 1;
    });
  }

  getUnitPrice(product: Product) {
    const selected = this.selectedWeight[product.id];
    return (
      product.price.weight.find((w) => w.weight === selected)?.price ??
      product.price.weight[0]?.price ??
      0
    );
  }

  addToCart(product: Product) {
    const weight = this.selectedWeight[product.id];
    const qty = this.selectedQty[product.id] ?? 1;
    const unitPrice = this.getUnitPrice(product);
    this.cartService.addToCart(product, weight, unitPrice, qty);

    this.snackBar.open(
      `${product.name} (${weight}g x ${qty}) added to cart!`,
      'Close',
      { duration: 3000 }
    );
  }

}
