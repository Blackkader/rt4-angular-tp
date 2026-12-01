import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { email, form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';
import { AuthService, Credentials } from '../../service/auth.service';
import { notBlacklisted } from '../../validators/blacklist';

const BLACKLISTED_EMAILS = ['salah@gmail.com', 'adem.kefi@yahoo.com', 'iyed-hizi@outlook.com'];

@Component({
  imports: [FormRoot, FormField],
  selector: 'app-login',
  template: `
    <h2>Connexion</h2>
    <form [formRoot]="loginForm" (submit)="login()" class="col-md-6 col-lg-4">
      @if (loginError()) {
        <div class="alert alert-danger" role="alert">{{ loginError() }}</div>
      }

      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input id="email" type="email" class="form-control" [formField]="loginForm.email" />
        @if (
          loginForm.email().invalid() && (loginForm.email().touched() || loginForm.email().dirty())
        ) {
          <div class="text-danger small">{{ loginForm.email().errors()[0].message }}</div>
        }
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">Mot de passe</label>
        <input
          id="password"
          type="password"
          class="form-control"
          [formField]="loginForm.password"
        />
        @if (
          loginForm.password().invalid() &&
          (loginForm.password().touched() || loginForm.password().dirty())
        ) {
          <div class="text-danger small">{{ loginForm.password().errors()[0].message }}</div>
        }
      </div>

      <button type="submit" class="btn btn-primary" [disabled]="loginForm().invalid() || loading()">
        Envoyer
      </button>
    </form>
  `,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  returnUrl = input('');

  private readonly credentials = signal<Credentials>({ email: '', password: '' });

  protected readonly loginForm = form(this.credentials, (f) => {
    required(f.email, { message: "L'email est obligatoire" });
    email(f.email, { message: "L'email n'est pas valide" });
    notBlacklisted(f.email, BLACKLISTED_EMAILS, 'Cet email est blacklisté');
    required(f.password, { message: 'Le mot de passe est obligatoire' });
    minLength(f.password, 4, { message: 'Le mot de passe doit avoir au moins 4 caractères' });
  });

  protected readonly loginError = signal('');
  protected readonly loading = signal(false);

  login() {
    if (this.loginForm().invalid() || this.loading()) return;

    this.loginError.set('');
    this.loading.set(true);
    this.auth.login(this.credentials()).subscribe({
      next: () => this.router.navigateByUrl(this.returnUrl() || '/'),
      error: (error) => {
        this.loading.set(false);
        this.loginError.set(
          error.status === 401
            ? 'Email ou mot de passe incorrect.'
            : 'Connexion impossible, réessayez plus tard.',
        );
      },
    });
  }
}
