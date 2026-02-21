import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import {
  MsalService,
} from '@azure/msal-angular';

@Component({
  standalone: true,
  selector: 'app-login',
  template: `
    <button (click)="login()">Login with Entra ID 2</button>
  `
})
export class LoginComponent {

  constructor(private auth: AuthService) {}

  login() {
    this.auth.login();
  }
}
