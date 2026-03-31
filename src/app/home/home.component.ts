import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home.component',
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  featuredProducts = [
    {
      name: 'Paru Idly Podi',
      description: 'Traditional South Indian idly podi made with roasted lentils',
      image: 'parupu.jpeg',
      price: '₹50 (50g)'
    },
    {
      name: 'Garlic Idly Podi',
      description: 'Aromatic idly podi with authentic garlic flavor',
      image: 'idli-podi.jpg',
      price: '₹60 (50g)'
    },
    {
      name: 'Murungai Idly Podi',
      description: 'Nutritious idly podi made with drumstick leaves',
      image: 'murungai.jpeg',
      price: '₹65 (50g)'
    }
  ];

  features = [
    {
      icon: '🌿',
      title: 'Authentic Taste',
      description: 'Traditional South Indian flavors made with premium ingredients'
    },
    {
      icon: '⭐',
      title: 'Premium Quality',
      description: 'Hand-picked ingredients ensuring the best quality in every pack'
    },
    {
      icon: '📦',
      title: 'Multiple Sizes',
      description: 'Available in 50g, 100g, 250g, 500g, and 1kg packs'
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery to your doorstep'
    }
  ];
}

