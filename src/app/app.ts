// src/app/app.ts
import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'; // Added RouterLinkActive
import { CartStore } from './features/cart/cart.store';
import { AuthStore } from './features/auth/auth.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // Add to imports
  templateUrl: './app.html'
})
export class App {
  protected readonly Naveen = inject(CartStore);
  protected readonly auth = inject(AuthStore);
}