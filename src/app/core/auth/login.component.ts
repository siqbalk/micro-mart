import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import {
  MsalService,
} from '@azure/msal-angular';

@Component({
  standalone: true,
  selector: 'app-login',
  template: `
    <button (click)="login()">Login with Entra ID</button>
  `,
   providers: [AuthService, MsalService] 
})
export class LoginComponent {

  constructor(private auth: AuthService) {}

  login() {
    this.auth.login();
  }
}
