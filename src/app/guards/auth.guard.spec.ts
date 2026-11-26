import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { AuthService } from '../service/auth.service';
import { authGuard, guestGuard } from './auth.guard';

describe('guards', () => {
  const route = {} as ActivatedRouteSnapshot;
  const state = { url: '/cv/3' } as RouterStateSnapshot;
  let router: Router;

  function setup(token: string | null) {
    localStorage.clear();
    if (token) localStorage.setItem('token', token);
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
    router = TestBed.inject(Router);
  }

  const run = (guard: typeof authGuard) => TestBed.runInInjectionContext(() => guard(route, state));

  it('authGuard redirige vers le login avec la page demandée', () => {
    setup(null);
    const redirect = run(authGuard) as UrlTree;
    expect(router.serializeUrl(redirect)).toBe('/login?returnUrl=%2Fcv%2F3');
  });

  it('authGuard laisse passer un utilisateur connecté', () => {
    setup('abc');
    expect(run(authGuard)).toBe(true);
  });

  it("guestGuard empêche un utilisateur connecté d'aller au login", () => {
    setup('abc');
    expect(router.serializeUrl(run(guestGuard) as UrlTree)).toBe('/');
    expect(TestBed.inject(AuthService).isAuthenticated()).toBe(true);
  });

  it('guestGuard laisse passer un visiteur', () => {
    setup(null);
    expect(run(guestGuard)).toBe(true);
  });
});
