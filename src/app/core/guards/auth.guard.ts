import { inject } from '@angular/core';
import { MsalGuard } from '@azure/msal-angular';
import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const guard = inject(MsalGuard);
  return guard.canActivate(route, state);
};
