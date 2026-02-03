import { TestBed } from '@angular/core/testing';
import { ProductList } from './product-list';
import { CartStore } from '../../features/cart/cart.store';
import { ProductService } from '../../core/services/product.service';
import { provideRouter } from '@angular/router';

describe('ProductList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [
        CartStore,
        provideRouter([]),
        // Mock the ProductService if it's injected
        { provide: ProductService, useValue: { getProducts: () => Promise.resolve([]) } }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProductList);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});