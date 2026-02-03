import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductCard } from './product-card';
import { Product } from '../../../features/products/product.model';
import { vi, describe, it, expect, beforeEach } from 'vitest'; // Import Vitest utilities

describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  const mockProduct: Product = {
    id: 1,
    title: 'Test Product',
    price: 100,
    images: ['test.jpg'],
    description: 'Test Desc',
    category: { id: 1, name: 'Test Cat', image: '' }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
      providers: [provideRouter([])] 
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;
    
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();
  });

  it('should display the product title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.product-title')?.textContent).toContain('Test Product');
  });

  it('should emit addToCart when button is clicked', async () => {
    // FIX: Use vi.spyOn instead of spyOn for Vitest compatibility
    const emitSpy = vi.spyOn(component.addToCart, 'emit');
    
    const button = fixture.nativeElement.querySelector('.add-btn') as HTMLButtonElement;
    
    // Dispatch event to handle stopPropagation() in the template
    button.dispatchEvent(new MouseEvent('click', {
      bubbles: true,
      cancelable: true
    }));

    fixture.detectChanges();
    await fixture.whenStable();

    expect(emitSpy).toHaveBeenCalledWith(mockProduct);
  });
});