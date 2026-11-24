import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../config/api';

export interface Credentials {
  email: string;
  password: string;
}

interface LoginResponse {
  id: string;
  ttl: number;
  userId: number;
}

const TOKEN_KEY = 'token';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly _token = signal(localStorage.getItem(TOKEN_KEY));

  readonly token = this._token.asReadonly();
  readonly isAuthenticated = computed(() => this._token() !== null);

  login(credentials: Credentials): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API_URL}/Users/login`, credentials).pipe(
      tap((response) => {
        localStorage.setItem(TOKEN_KEY, response.id);
        this._token.set(response.id);
      }),
    );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this._token.set(null);
  }
}
