import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);

  // SSR: no hay token en localStorage => manda a login sin navegar (UrlTree)
  if (!isBrowser) {
    return router.parseUrl('/login');
  }

  return auth.isLoggedIn() ? true : router.parseUrl('/login');
};
