import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, LoginPayload, LoginRequest, RegisterRequest } from '../models/auth.model';
import { RoleCode, UserProfile } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenKey = 'emall_access_token';
  private readonly currentUserSubject = new BehaviorSubject<UserProfile | null>(null);

  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    const token = this.token;
    if (token) {
      this.fetchProfile().subscribe({
        error: () => this.clearSession()
      });
    }
  }

  get currentUser(): UserProfile | null {
    return this.currentUserSubject.value;
  }

  login(credentials: LoginRequest): Observable<UserProfile> {
    return this.http.post<ApiResponse<LoginPayload>>(`${environment.apiUrl}/api/auth/login`, credentials).pipe(
      tap(response => this.storeToken(response.data.accessToken)),
      switchMap(() => this.fetchProfile())
    );
  }

  register(payload: RegisterRequest): Observable<UserProfile> {
    return this.http.post<ApiResponse<UserProfile>>(`${environment.apiUrl}/api/auth/register`, payload).pipe(
      tap(response => this.currentUserSubject.next(response.data)),
      switchMap(response => of(response.data))
    );
  }

  fetchProfile(): Observable<UserProfile> {
    return this.http.get<ApiResponse<UserProfile>>(`${environment.apiUrl}/api/auth/me`).pipe(
      tap(response => this.currentUserSubject.next(response.data)),
      switchMap(response => of(response.data))
    );
  }

  logout(): void {
    this.clearSession();
  }

  hasRole(role: RoleCode): boolean {
    const user = this.currentUserSubject.value;
    return !!user && user.roles.includes(role);
  }

  get token(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  private storeToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  private clearSession(): void {
    localStorage.removeItem(this.tokenKey);
    this.currentUserSubject.next(null);
  }
}
