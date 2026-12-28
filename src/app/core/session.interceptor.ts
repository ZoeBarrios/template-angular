import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Session } from './session';

/** Si la sesión vence a mitad de uso, vuelve al login. */
export const sessionInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  // Las rutas de /auth manejan sus propios 401 (por ejemplo, una contraseña incorrecta).
  const session = req.url.startsWith('/api/auth/') ? null : inject(Session);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (session && error instanceof HttpErrorResponse && error.status === 401) {
        session.clear();
        void router.navigate(['/login'], { queryParams: { from: router.url } });
      }
      return throwError(() => error);
    }),
  );
};
