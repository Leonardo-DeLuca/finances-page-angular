//FILE (LOGIN-GUARD.TS) - Arquivo guard para verificação de logado, porém difere do auth-guard nas navegações e lógica.
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const LoginGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return router.parseUrl('/app');
  }

  return true;
};
