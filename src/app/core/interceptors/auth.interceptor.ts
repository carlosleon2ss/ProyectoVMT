import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.accessToken();

  const esSupabase = req.url.startsWith(environment.supabaseUrl);
  const esTuApi = req.url.startsWith(environment.apiUrl);

  const authReq = token && (esSupabase || esTuApi)
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
          ...(esSupabase ? { apikey: environment.supabaseKey } : {}),
        },
      })
    : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        auth.logout().then(() => router.navigate(['/login']));
      }
      return throwError(() => err);
    })
  );
};