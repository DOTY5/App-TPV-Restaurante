import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const urlGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  if (authService.accesoConcedido) {
    authService.accesoConcedido = false;
    return true;
  }

  router.navigate(['/']);
  return false;
};
