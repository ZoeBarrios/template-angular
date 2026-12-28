import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from './session';

/** Sin sesión manda al login y guarda la página pedida para volver después. */
export const requireAuth: CanActivateFn = async (_route, state) => {
  const router = inject(Router);
  if (await inject(Session).load()) return true;
  return router.createUrlTree(['/login'], {
    queryParams: state.url === '/' ? {} : { from: state.url },
  });
};

export const requireAnonymous: CanActivateFn = async () => {
  const router = inject(Router);
  return (await inject(Session).load()) ? router.createUrlTree(['/']) : true;
};
