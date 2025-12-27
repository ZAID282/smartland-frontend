import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LanguageService } from 'src/app/core/services/language.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  forgotForm: FormGroup;
  loading = false;
  emailSent = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private languageService: LanguageService,
    private router: Router
  ) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.authService.forgotPassword(this.forgotForm.value.email).subscribe({
      next: (response) => {
        this.loading = false;
        this.emailSent = true;
        this.snackBar.open(
          response.message,
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 5000 }
        );
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open(
          error.message || this.languageService.instant('AUTH.FORGOT_ERROR'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 5000 }
        );
      }
    });
  }

  backToLogin(): void {
    this.router.navigate(['/auth/login']);
  }
}