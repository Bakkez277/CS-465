import { Injectable, Provider } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { Observable } from 'rxjs';

import { AuthenticationService } from '../services/authentication.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(
    private authenticationService: AuthenticationService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    const isApiRequest =
      request.url.startsWith('http://localhost:3000/api/');

    const isProtectedMethod =
      ['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method);

    const isAuthAPI =
      request.url === 'http://localhost:3000/api/login' ||
      request.url === 'http://localhost:3000/api/register';

    if (
      isApiRequest &&
      isProtectedMethod &&
      !isAuthAPI &&
      this.authenticationService.isLoggedIn()
    ) {
      const token = this.authenticationService.getToken();

      const authReq = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      return next.handle(authReq);
    }

    return next.handle(request);
  }
}

// Register the JWT interceptor
export const authInterceptProvider: Provider = {
  provide: HTTP_INTERCEPTORS,
  useClass: JwtInterceptor,
  multi: true
};