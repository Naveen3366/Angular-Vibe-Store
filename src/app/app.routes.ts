// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { 
    path: 'products', 
    loadComponent: () => import('./pages/product-list/product-list').then(m => m.ProductList) 
  },
{ 
    path: 'product/:id', 
    loadComponent: () => import('./pages/product-detail/product-detail').then(m => m.ProductDetail),
    data: { prerender: false } // Tells the build tool to skip route extraction for this path
  },
  { 
    path: 'cart', 
    loadComponent: () => import('./features/cart/cart').then(m => m.CartComponent) ,
    canActivate : [authGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/auth').then(m => m.Auth),
    data : { prerender : false}
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile').then(m => m.Profile),
    canActivate : [authGuard]
  },
  { 
  path: 'checkout', 
  // Ensure the class name 'Checkout' matches what is in your checkout.ts
  loadComponent: () => import('./pages/checkout/checkout').then(m => m.Checkout),
  canActivate: [authGuard] // Keeps checkout secure
}
];