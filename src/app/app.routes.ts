import { Routes } from '@angular/router';
import { serviceExistsGuard } from './core/guard/service-exists.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'contact-us',
    loadComponent: () => import('./features/contact-us/contact-us').then((m) => m.ContactUs),
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services').then((m) => m.Services),
  },
  {
    path: 'services/:slug',
    canActivate: [serviceExistsGuard],
    loadComponent: () =>
      import('./features/services/service-detail/service-detail').then((m) => m.ServiceDetail),
  },
  { path: '**', redirectTo: '' },
];
