import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '../../features/auth/auth.store';

export const authGuard = () => {
  const store = inject(AuthStore);
  const router = inject(Router);

  if (!store.isLoggedIn()) {
    return router.parseUrl('/login'); // Redirect to login if not authenticated
  }
  return true;
};