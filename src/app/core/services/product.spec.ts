import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service'; // Import the Service class
// import { Product } from '../features/products/product.model'; // This is just for typing

describe('ProductService', () => {
  let service: ProductService; // Use the Service type here

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductService] // Provide the Service class
    });
    
    // FIX: Inject ProductService, not Product
    service = TestBed.inject(ProductService); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});