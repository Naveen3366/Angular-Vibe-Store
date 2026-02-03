import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthStore } from './auth.store';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  protected readonly store = inject(AuthStore);
  private router = inject(Router);

  isLoginMode = signal(true); // Toggle between Login and Sign-Up
  
  name = '';
  email = '';
  password = '';

  async handleSubmit() {
    try {
      if (this.isLoginMode()) {
        await this.store.login({ email: this.email, password: this.password });
      } else {
        await this.store.signUp({ 
          name: this.name, 
          email: this.email, 
          password: this.password 
        });
      }
      this.router.navigate(['/products']);
    } catch (e) {
      alert('Authentication failed. Please check your details.');
    }
  }
}