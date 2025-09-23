import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'emall_auth_token';

  constructor(private router: Router) {}

  public isLoggedIn(): boolean {
    return !!localStorage.getItem(this.storageKey);
  }

  public login(email: string, password: string): boolean {
    // TODO: replace with backend call. For now, simulate success if non-empty
    const success = !!email && !!password;
    if (success) {
      localStorage.setItem(this.storageKey, 'demo-token');
    }
    return success;
  }

  public logout(): void {
    localStorage.removeItem(this.storageKey);
    this.router.navigateByUrl('/login');
  }
}
