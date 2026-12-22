import { Routes } from '@angular/router';
import { ContactUs } from './features/contact-us/contact-us';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'contact-us',
    loadComponent: () => import('./features/contact-us/contact-us').then((m) => m.ContactUs),
  },
  { path: '**', redirectTo: '' },
];
