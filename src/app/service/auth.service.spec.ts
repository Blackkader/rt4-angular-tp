import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { API_URL } from '../config/api';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('stocke le token dans le localStorage après le login', () => {
    const auth = TestBed.inject(AuthService);
    auth.login({ email: 'a@b.tn', password: 'secret' }).subscribe();

    const req = http.expectOne(`${API_URL}/Users/login`);
    expect(req.request.method).toBe('POST');
    req.flush({ id: 'abc', ttl: 1209600, userId: 1 });

    expect(localStorage.getItem('token')).toBe('abc');
    expect(auth.isAuthenticated()).toBe(true);
  });

  it('reprend le token existant et le supprime au logout', () => {
    localStorage.setItem('token', 'xyz');
    const auth = TestBed.inject(AuthService);
    expect(auth.token()).toBe('xyz');

    auth.logout();
    expect(auth.isAuthenticated()).toBe(false);
    expect(localStorage.getItem('token')).toBeNull();
  });
});
