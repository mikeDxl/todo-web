import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse, AuthUser } from '../models/auth';
import { TokenStorageService } from './token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://20.151.98.64:8000/api';

  constructor(
    private http: HttpClient,
    private tokenStore: TokenStorageService
  ) {}

  register(payload: { name: string; email: string; password: string; password_confirmation: string; }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/register`, payload).pipe(
      tap(res => this.tokenStore.set(res.token))
    );
  }

  login(payload: { email: string; password: string; }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/login`, payload).pipe(
      tap(res => this.tokenStore.set(res.token))
    );
  }

  me(): Observable<AuthUser> {
    return this.http.get<AuthUser>(`${this.api}/me`);
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.api}/logout`, {}).pipe(
      tap(() => this.tokenStore.clear())
    );
  }

  getToken(): string | null {
    return this.tokenStore.get();
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
