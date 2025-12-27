import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LanguageService } from '../services/language.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private languageService: LanguageService
  ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = '';

        if (error.status === 401) {
          // Auto logout if 401 response returned from api
          this.authService.logout();
          errorMessage = this.languageService.instant('ERRORS.UNAUTHORIZED');
        } else if (error.status === 403) {
          errorMessage = this.languageService.instant('ERRORS.FORBIDDEN');
        } else if (error.status === 404) {
          errorMessage = this.languageService.instant('ERRORS.NOT_FOUND');
        } else if (error.status === 500) {
          errorMessage = this.languageService.instant('ERRORS.SERVER_ERROR');
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        } else {
          errorMessage = this.languageService.instant('ERRORS.GENERAL');
        }

        // Show error message
        this.snackBar.open(errorMessage, this.languageService.instant('COMMON.CLOSE'), {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });

        return throwError(() => error);
      })
    );
  }
}