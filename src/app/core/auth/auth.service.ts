import { Injectable } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import { loginRequest } from './auth.config';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private msal: MsalService) {}

  login() {
    this.msal.loginRedirect(loginRequest);
  }

  logout() {
    this.msal.logoutRedirect();
  }

  get user() {
    return this.msal.instance.getActiveAccount();
  }

  isLoggedIn(): boolean {
    return this.user != null;
  }
}
