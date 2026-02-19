import { inject } from '@angular/core';
import { MsalGuard } from '@azure/msal-angular';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

export const authGuard = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => inject(MsalGuard).canActivate(route, state);
