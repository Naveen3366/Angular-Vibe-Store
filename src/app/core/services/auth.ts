import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Auth {
  // 1. MUST define the URL at the class level
  private readonly API_URL = 'https://api.escuelajs.co/api/v1';

  async login(credentials: { email: string; password: string }) {
    const res = await fetch(`${this.API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  }

  async getProfile(token: string) {
    const res = await fetch(`${this.API_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
  }

  async register(userData: any) {
    // 2. Ensure payload exactly matches the User Schema
    const payload = {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      // API requires a valid image URL for 'avatar'
      avatar: 'https://i.imgur.com/LDOO4Qs.jpg' 
    };

    const res = await fetch(`${this.API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }, // Must be JSON
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errorBody = await res.json();
      // This will now log the specific field that failed (e.g. "password too short")
      console.error('Registration Error Details:', errorBody); 
      throw new Error(errorBody.message || 'Registration failed');
    }
    return res.json();
  }
}