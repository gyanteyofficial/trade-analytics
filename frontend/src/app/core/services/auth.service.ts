import { Injectable, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { tap, delay } from 'rxjs/operators';
import { User, AuthResponse, LoginRequest, RegisterRequest } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  private _user = signal<User | null>(null);

  user = this._user.asReadonly();
  isAuthenticated = computed(() => !!this._user());

  initAuth(): void {
    const stored = localStorage.getItem('ta_user');
    const token = localStorage.getItem('ta_token');
    if (stored && token) {
      try {
        this._user.set(JSON.parse(stored));
      } catch {
        this.clearStorage();
      }
    }
  }

  login(req: LoginRequest): Observable<AuthResponse> {
    // Mock auth — will call backend API once wired
    if (req.email && req.password.length >= 6) {
      const response: AuthResponse = {
        token: 'mock-jwt-' + Date.now(),
        refreshToken: 'mock-refresh-' + Date.now(),
        user: { id: '1', name: 'Rahul Sharma', email: req.email, role: 'USER' },
      };
      return of(response).pipe(
        delay(600),
        tap(res => this.persist(res)),
      );
    }
    return throwError(() => ({ message: 'Invalid credentials' })).pipe(delay(600));
  }

  register(req: RegisterRequest): Observable<AuthResponse> {
    const response: AuthResponse = {
      token: 'mock-jwt-' + Date.now(),
      refreshToken: 'mock-refresh-' + Date.now(),
      user: { id: '1', name: req.name, email: req.email, role: 'USER' },
    };
    return of(response).pipe(delay(800), tap(res => this.persist(res)));
  }

  logout(): void {
    this.clearStorage();
    this._user.set(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('ta_token');
  }

  private persist(res: AuthResponse): void {
    localStorage.setItem('ta_token', res.token);
    localStorage.setItem('ta_refresh', res.refreshToken);
    localStorage.setItem('ta_user', JSON.stringify(res.user));
    this._user.set(res.user);
  }

  private clearStorage(): void {
    localStorage.removeItem('ta_token');
    localStorage.removeItem('ta_refresh');
    localStorage.removeItem('ta_user');
  }
}
