import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthStore } from '../../features/auth/auth.store';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  protected readonly auth = inject(AuthStore);
  
  // Local form state
  addressForm = {
    phone: '',
    addressLine: '',
    landmark: '',
    city: '',
    state: '',
    pincode: ''
  };

  ngOnInit() {
    this.auth.loadAddress();
    if (this.auth.address()) {
      this.addressForm = { ...this.auth.address()! };
    }
  }

  updateProfile() {
    this.auth.saveAddress(this.addressForm);
    alert('Address updated successfully!');
  }

  clearAddress() {
    this.auth.deleteAddress();
    this.addressForm = { phone: '', addressLine: '', landmark: '', city: '', state: '', pincode: '' };
  }
}