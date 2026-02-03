import { Component, inject, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink} from '@angular/router';
import { CartStore } from '../../features/cart/cart.store';
import { AuthStore } from '../../features/auth/auth.store';

@Component({
  selector: 'app-checkout',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})

export class Checkout implements OnInit {

  protected readonly cartStore = inject(CartStore);
  protected readonly authStore = inject(AuthStore);
  private router = inject(Router);

  shippingAddress = {
    phone: '',
    addressLine: '',
    city: '',
    pincode: ''
  };

  ngOnInit() {

    if(this.cartStore.items().length === 0){
      this.router.navigate(['/products']);
      return
    }

    this.authStore.loadAddress();
    const saved = this.authStore.address();
    if (saved) {
      this.shippingAddress = {...saved};
    }
  }

  placeOrder(){

    if(!this.shippingAddress.phone || !this.shippingAddress.addressLine){
      alert('Please fill in your shipping details.');
      return
    }

    console.log('OrderDetails:',{
      items: this.cartStore.items(),
      totals: this.cartStore.totalPrice(),
      shipping: this.shippingAddress
    },
  
    this.cartStore.clearCart());

  alert('Vibe Check Passed! Your Order is on the Way.');

  this.cartStore.clearCart();
  this.router.navigate(['/products']);
    
  }
}
