import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const anonymousGuard: CanActivateFn = (childRoute, state) => {
  const router = inject(Router);

  if (sessionStorage.getItem('user')) {
    router.navigate(['/dashboard']).catch();
    return false;
  }
  return true;
};
