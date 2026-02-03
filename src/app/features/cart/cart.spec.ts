import { TestBed } from '@angular/core/testing';
import { CartStore } from './cart.store';
import { Product } from '../products/product.model';

describe('CartStore', () => {
  let store: InstanceType<typeof CartStore>;

  const mockProduct: Product = { id: 1, title: 'Item', price: 50, images: [], description: '', category: {id: 1, name: '', image: ''} };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CartStore]
    });
    store = TestBed.inject(CartStore);
  });

  it('should start with an empty cart', () => {
    expect(store.count()).toBe(0);
    expect(store.items().length).toBe(0);
  });

  it('should add item and update total price', () => {
    store.addToCart(mockProduct);
    expect(store.count()).toBe(1);
    expect(store.totalPrice()).toBe(50);
  });

  it('should remove item by id', () => {
    store.addToCart(mockProduct);
    store.removeFromCart(1);
    expect(store.count()).toBe(0);
  });
});