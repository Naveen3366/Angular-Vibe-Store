import { signalStore,withState,withComputed,withMethods,patchState } from "@ngrx/signals";
import { computed } from "@angular/core";
import { Product } from "../products/product.model";

export interface cartState {
    items: Product[];
    loading: boolean;
}

const initialState: cartState = {
  items: [],
  loading: false,
};

// 2. Create the Store
export const CartStore = signalStore(
  { providedIn: 'root' }, // Makes it a global singleton
  withState(initialState),
  
  // 3. Computed signals (Selectors) - automatically update when 'items' change
  withComputed(({ items }) => ({
    count: computed(() => items().length),
    totalPrice: computed(() => 
      items().reduce((acc, item) => acc + item.price, 0)
    ),
  })),

  // 4. Methods to update the state
  withMethods((store) => ({
    addToCart(product: Product) {
      patchState(store, (state) => ({ 
        items: [...state.items, product]
      }));
    },

    removeFromCart(id: number) {
      patchState(store, (state) => ({ 
        items: state.items.filter(item => item.id !== id) 
      }));
    },
    
    clearCart() {
      patchState(store, { items: [] });
    }
  }))
);