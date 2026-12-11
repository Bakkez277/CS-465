import { Inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  authResp: AuthResponse = new AuthResponse();

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService
  ) {}

  // Retrieve JWT from local storage
  public getToken(): string {
    const token = this.storage.getItem('travlr-token');

    if (!token) {
      return '';
    }

    return token;
  }

  // Save JWT to local storage
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  // Remove JWT when logging out
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // Check whether the JWT exists and has not expired
  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));

      return typeof payload.exp === 'number' &&
        payload.exp > Date.now() / 1000;

    } catch (error) {
      console.error('Invalid JWT:', error);
      return false;
    }
  }

  // Retrieve the currently authenticated user
  public getCurrentUser(): User {
    const token = this.getToken();

    if (!this.isLoggedIn()) {
      return new User();
    }

    const payload = JSON.parse(atob(token.split('.')[1]));

    const user = new User();

    user.email = payload.email;
    user.name = payload.name;

    return user;
  }

  // Authenticate an existing user
  public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, passwd).pipe(
      tap((response: AuthResponse) => {
        this.authResp = response;
        this.saveToken(response.token);

        console.log('Login successful');
      })
    );
  }

  // Register a new user
  public register(user: User, passwd: string): void {
    this.tripDataService.register(user, passwd)
      .subscribe({
        next: (value: AuthResponse) => {
          if (value && value.token) {
            this.authResp = value;
            this.saveToken(this.authResp.token);

            console.log('Registration successful');
          }
        },
        error: (error: any) => {
          console.error('Registration error:', error);
        }
      });
  }
}