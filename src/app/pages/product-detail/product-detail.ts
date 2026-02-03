// src/app/pages/product-detail/product-detail.ts
import { Component, inject, resource, computed } from '@angular/core';
import { ProductCard } from '../../shared/components/product-card/product-card'; // Import the card
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartStore } from '../../features/cart/cart.store';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, ProductCard], // Add ProductCard here
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail {
  private route = inject(ActivatedRoute);
  protected readonly store = inject(CartStore);

  productResource = resource({
    params: () => this.route.snapshot.params['id'],
    loader: async ({ params: id }) => {
      const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
      return res.json();
    }
  });

  // Fetch similar products based on category
  similarProductsResource = resource({
    // Only run if we have a category ID from the main product
    params: () => this.productResource.value()?.category?.id,
    loader: async ({ params: catId }) => {
      if (!catId) return [];
      const res = await fetch(`https://api.escuelajs.co/api/v1/products/?categoryId=${catId}`);
      const all: any[] = await res.json();
      // Filter out the current product so it doesn't recommend itself
      return all.filter(p => p.id !== this.productResource.value()?.id).slice(0, 4);
    }
  });
}