import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <button (click)="logout()">Logout</button>
    <router-outlet></router-outlet>
  `
})
export class ShellComponent {

  constructor(private auth: AuthService) {}

  logout() {
    this.auth.logout();
  }
}
