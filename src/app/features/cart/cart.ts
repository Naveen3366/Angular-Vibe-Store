import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartStore } from './cart.store';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe,RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {
  // Inject the global store
  protected readonly store = inject(CartStore);

  // Methods to interact with state
  removeItem(id: number) {
    this.store.removeFromCart(id);
  }

  clear() {
    this.store.clearCart();
  }
}
