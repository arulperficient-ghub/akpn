import { Routes } from '@angular/router';
import { MenuComponent } from './menu/menu.component';
import { HomeComponent } from './home/home.component';
import { ProductComponent } from './product/product.component';
import { ContactComponent } from './contact/contact.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [
    {path: '', component: HomeComponent, title: 'Home Page'},
    {path: 'home', component: HomeComponent, title: 'Home Page'},
    {path: 'products', component: ProductComponent, title: 'Products Page'},
    {path: 'cart', component: CartComponent, title: 'Cart'},
    {path: 'contact', component: ContactComponent, title: 'Contact Page'}
];
