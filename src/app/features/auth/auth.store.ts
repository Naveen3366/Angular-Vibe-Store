import { signalStore, withState, withMethods, patchState, withComputed } from '@ngrx/signals';
import { computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';
import { UserAddress } from './user-data.model';

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState({
    user: null as any,
    token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
    address: null as UserAddress | null,
    loading: false // Ensure this is defined here
  }),
  withComputed(({ token }) => ({
    isLoggedIn: computed(() => !!token())
  })),
  
  withMethods((store, authService = inject(Auth), router = inject(Router), platformId = inject(PLATFORM_ID)) => ({

async login(credentials: any) {
    patchState(store, { loading: true });
    try {
      const { access_token } = await authService.login(credentials);
      
      if (isPlatformBrowser(platformId)) {
        localStorage.setItem('token', access_token);
      }
      
      // FIX: Use 'authService.getProfile' instead of 'Auth.getProfile'
      const user = await authService.getProfile(access_token);
      patchState(store, { user, token: access_token, loading: false });

      this.loadAddress();
    } catch (e) {
      patchState(store, { loading: false });
      throw e;
    }
  },
    logout() {
      if (isPlatformBrowser(platformId)) {
        localStorage.removeItem('token');
      }

      patchState(store, { user: null, token: null, address:null });

      router.navigate(['/products']);
    },

    //Adding to Git Hub
    
    // Add this method inside withMethods
async signUp(userData: any) {
  patchState(store, { loading: true });
  try {
    // 1. Create the user
    await authService.register(userData);
    
    // 2. Log in immediately with the same credentials
    await this.login({ 
      email: userData.email, 
      password: userData.password 
    });
  } catch (e) {
    patchState(store, { loading: false });
    throw e;
  }
},

loadAddress(){

  const userId = store.user()?.id;

  if(isPlatformBrowser(platformId) && userId){
      const saved = localStorage.getItem(`address_${userId}`);

      if(saved){
        patchState(store, { address: JSON.parse(saved)});
      }else{
        patchState(store, { address:null }) ;
      }
  }
},
saveAddress(newAddress: UserAddress) {
  const userId = store.user()?.id;
  
    if (isPlatformBrowser(platformId) && userId) {

      localStorage.setItem(`address_${userId}`, JSON.stringify(newAddress));
      patchState(store, { address: newAddress });
    }
  },

  deleteAddress() {
  const userId = store.user()?.id;

    if (isPlatformBrowser(platformId) && userId) {
      localStorage.removeItem(`address_${userId}`);
      patchState(store, { address: null });
    }
  },

  }))
);