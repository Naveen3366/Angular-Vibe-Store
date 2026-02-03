// src/app/shared/components/product-card/product-card.ts
import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product as ProductModel } from '../../../features/products/product.model';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl:'./product-card.html',
  styleUrl:'./product-card.css',
})
export class ProductCard {
  product = input.required<ProductModel>();
  addToCart = output<ProductModel>();
}