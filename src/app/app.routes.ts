import { Routes } from '@angular/router';
import { requireAnonymous, requireAuth } from './core/auth.guards';
import { AppLayout } from './layouts/app-layout';
import { AuthLayout } from './layouts/auth-layout';
import { MessagePage } from './shared/message-page';

export const routes: Routes = [
  {
    path: '',
    component: AppLayout,
    canActivate: [requireAuth],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/tasks/tasks').then((m) => m.Tasks),
      },
    ],
  },
  {
    path: '',
    component: AuthLayout,
    canActivate: [requireAnonymous],
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login').then((m) => m.Login),
      },
      {
        path: 'registro',
        loadComponent: () => import('./features/auth/register').then((m) => m.Register),
      },
    ],
  },
  {
    path: 'error',
    component: MessagePage,
    data: { title: 'No se pudo conectar con el servidor.' },
  },
  { path: '**', component: MessagePage, data: { title: 'Esta página no existe.' } },
];
