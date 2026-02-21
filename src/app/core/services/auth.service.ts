import { Injectable, signal } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import {
  AuthenticationResult,
  RedirectRequest,
  AccountInfo
} from '@azure/msal-browser';
import { loginRequest } from '../auth/auth.config';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private initialized = false;

  userSignal = signal<AccountInfo | null>(null);

  constructor(private msal: MsalService) {}

  // ✅ Called from APP_INITIALIZER
  async initMsalIfNeeded(): Promise<void> {

    if (this.initialized) return;

    await this.msal.instance.initialize();

    // ⭐ VERY IMPORTANT for redirect flow
    const result = await this.msal.instance.handleRedirectPromise();

    if (result?.account) {
      this.msal.instance.setActiveAccount(result.account);
    }

    const account = this.msal.instance.getActiveAccount()
      || this.msal.instance.getAllAccounts()[0];

    if (account) {
      this.msal.instance.setActiveAccount(account);
      this.userSignal.set(account);
    }

    this.initialized = true;
  }

  // ✅ LOGIN
  login() {
    this.msal.loginRedirect(loginRequest as RedirectRequest);
  }

  // ✅ LOGOUT
  logout() {
    this.msal.logoutRedirect();
  }

  // ✅ UI helper
  isLoggedIn(): boolean {
    return !!this.userSignal();
  }
}
