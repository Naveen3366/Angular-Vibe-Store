import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // Makes the service available everywhere
})
export class ProductService {
  private readonly API_URL = 'https://api.escuelajs.co/api/v1';

  // Fetch all categories for your filter bar
  async getCategories() {
    const res = await fetch(`${this.API_URL}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  }

  // Fetch products, with an optional category filter
async getProducts(categoryId?: number | null, title?: string) {
  let url = `https://api.escuelajs.co/api/v1/products?`;
  
  if (categoryId) url += `categoryId=${categoryId}&`;
  if (title) url += `title=${title}`; // Platzi API supports title filtering
  
  const res = await fetch(url);
  return res.json();
}
}