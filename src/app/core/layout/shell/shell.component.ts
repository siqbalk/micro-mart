import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'shell',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./shell.component.css'],
  templateUrl: './shell.component.html'
})
export class ShellComponent {

  constructor(public auth: AuthService) {}

  user = computed(() => this.auth.userSignal());

  logout() {
    this.auth.logout();
  }
}
