import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SERVICES } from '../../data/services.data';

export const serviceExistsGuard: CanActivateFn = (route) =>
  SERVICES.some((service) => service.slug === route.paramMap.get('slug')) ||
  inject(Router).createUrlTree(['/services']);
