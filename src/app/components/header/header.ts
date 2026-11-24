import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  template: `
    <nav class="navbar navbar-expand flex-wrap bg-body-tertiary px-3">
      <a class="navbar-brand" routerLink="">CvTech</a>
      <div class="navbar-nav flex-wrap">
        @for (link of links; track link.path) {
          <a
            class="nav-link"
            [routerLink]="link.path"
            routerLinkActive="active text-primary"
            [routerLinkActiveOptions]="{ exact: true }"
            >{{ link.label }}</a
          >
        }
      </div>
      <div class="navbar-nav ms-auto">
        @if (auth.isAuthenticated()) {
          <button type="button" class="nav-link" (click)="logout()">Logout</button>
        } @else {
          <a class="nav-link" routerLink="login" routerLinkActive="active text-primary">Login</a>
        }
      </div>
    </nav>
  `,
})
export class Header {
  auth = inject(AuthService);
  private readonly router = inject(Router);

  links = [
    { path: '', label: 'Cv' },
    { path: 'todo', label: 'Todo' },
    { path: 'week-todo', label: 'Week Todo' },
    { path: 'mini-word', label: 'Mini Word' },
    { path: 'color', label: 'Color' },
    { path: 'ttc', label: 'TTC' },
    { path: 'rainbow', label: 'Rainbow' },
  ];

  logout() {
    this.auth.logout();
    this.router.navigate(['']);
  }
}
