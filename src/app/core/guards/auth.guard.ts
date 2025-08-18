import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserService } from '../services/user.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userService = inject(UserService);
  const user = sessionStorage.getItem('user'); // Assuming 'user' is the key for user data

  if (user) {
    userService.loginEvent();
    return true; // User exists, allow access
  } else {
    router.navigate(['/login']); // No user, redirect to login page
    return false;
  }
};
