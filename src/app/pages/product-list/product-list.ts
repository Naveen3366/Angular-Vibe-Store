import { Component, inject, resource, signal, effect } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { CartStore } from '../../features/cart/cart.store';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  private productService = inject(ProductService);

  protected readonly store = inject(CartStore);

 // 1. The raw input signal (updates immediately)
  searchQuery = signal(''); 

  // The debounced signal (updates after a delay)
  debouncedSearchQuery = signal('');

  constructor() {
    // Create an effect to manage the debounce logic
    effect((onCleanup) => {
      const query = this.searchQuery();
      const timeout = setTimeout(() => {
        this.debouncedSearchQuery.set(query);
      }, 300); // Wait 300ms after the last keystroke

      onCleanup(() => clearTimeout(timeout));
    });
  }

  selectedCategory = signal<number | null>(null);

  categoriesResource = resource({
    loader: () => this.productService.getCategories()
  });

  productsResource = resource({
  // Link the resource to the debounced signal instead
    params: () => ({ 
      catId: this.selectedCategory(),
      search: this.debouncedSearchQuery() 
    }),
   
    // 3. Destructure 'params' in the loader
    loader: async ({ params }) => {
      let url = 'https://api.escuelajs.co/api/v1/products';
      
      const queryParams = new URLSearchParams();
      if (params.catId) queryParams.append('categoryId', params.catId.toString());
      if (params.search) queryParams.append('title', params.search);
      
      const queryString = queryParams.toString();
      const finalUrl = queryString ? `${url}?${queryString}` : url;

      const res = await fetch(finalUrl);
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    }    
  });

  // Method for the search input in your HTML
  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  selectCategory(id: number | null) {
    this.selectedCategory.set(id);
  }
}