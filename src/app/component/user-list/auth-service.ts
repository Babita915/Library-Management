import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from './environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  static isAuthenticated() {
      throw new Error("Method not implemented.");
  }

  private readonly apiUrl = environment.apiBaseUrl;
  private _isLoggedIn: boolean = false;

  constructor(private http: HttpClient) {}

  get isLoggedIn(): boolean {
    return this._isLoggedIn || !!localStorage.getItem('JWT_Token');
  }

  // --- LOGIN ---
  login(email: string, password: string): Observable<{ token: string; user: any; role: string }> {

    const loginEndpoint = `${this.apiUrl}/auth/login`;

    return this.http.post<{ token: string; user: any; role: string }>(loginEndpoint, { email, password })
      .pipe(
        tap(response => {
          if (response && response.token) {
            localStorage.setItem('JWT_Token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            localStorage.setItem('role', response.user.role?.toUpperCase() || 'USER');
            this._isLoggedIn = true;
          }
        }),
        catchError((error: HttpErrorResponse) => {
          const msg = error?.status === 0 ? 'Server unreachable or CORS' : (error?.status === 401 ? 'Invalid credentials' : `${error.status} - ${error.message}`);
          console.error('Login error:', msg);
          return of({ token: '', user: null, role: '' } as any);
        })
      );
  }

  logout(): void {
    localStorage.removeItem('JWT_Token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    this._isLoggedIn = false;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('JWT_Token');
  }

  // isLoggedIn(): boolean {
  //   return this.isAuthenticated();
  // }

  getRole(): string | null {
    return localStorage.getItem('role');
  }
}
