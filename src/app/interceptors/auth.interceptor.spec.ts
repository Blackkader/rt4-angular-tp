import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { API_URL } from '../config/api';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;

  function setup() {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  }

  beforeEach(() => localStorage.clear());
  afterEach(() => controller.verify());

  it("ajoute le token aux requêtes vers l'API", () => {
    localStorage.setItem('token', 'abc');
    setup();
    http.delete(`${API_URL}/personnes/1`).subscribe();
    expect(
      controller.expectOne(`${API_URL}/personnes/1`).request.headers.get('Authorization'),
    ).toBe('abc');
  });

  it("n'ajoute rien sans token", () => {
    setup();
    http.get(`${API_URL}/personnes`).subscribe();
    expect(controller.expectOne(`${API_URL}/personnes`).request.headers.has('Authorization')).toBe(
      false,
    );
  });

  it("n'envoie pas le token à un autre domaine", () => {
    localStorage.setItem('token', 'abc');
    setup();
    http.get('https://example.com/data').subscribe();
    expect(
      controller.expectOne('https://example.com/data').request.headers.has('Authorization'),
    ).toBe(false);
  });
});
