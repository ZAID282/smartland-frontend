import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LanguageService } from 'src/app/core/services/language.service';
import { UserRole } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  loading = false;
  hidePassword = true;
  hideConfirmPassword = true;
  selectedRole: UserRole | null = null;

  roles: { value: UserRole; label: string; icon: string; description: string }[] = [
    {
      value: 'farmer',
      label: 'ROLES.FARMER',
      icon: 'agriculture',
      description: 'AUTH.FARMER_DESC'
    },
    {
      value: 'landowner',
      label: 'ROLES.LANDOWNER',
      icon: 'landscape',
      description: 'AUTH.LANDOWNER_DESC'
    }
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private languageService: LanguageService
  ) {
    if (this.authService.isLoggedIn) {
      this.router.navigate(['/']);
    }

    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      nameAr: ['', [Validators.required, Validators.minLength(3)]],
      nameEn: ['', [Validators.required, Validators.minLength(3)]],
      nationalId: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^(\+962|00962|0)?7[789]\d{7}$/)]],
      role: ['', [Validators.required]],
      agreedToTerms: [false, [Validators.requiredTrue]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  ngOnInit(): void {}

  passwordMatchValidator(group: FormGroup): { [key: string]: boolean } | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  selectRole(role: UserRole): void {
    this.selectedRole = role;
    this.registerForm.patchValue({ role });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const formValue = this.registerForm.value;
    const registerRequest = {
      email: formValue.email,
      password: formValue.password,
      name: {
        ar: formValue.nameAr,
        en: formValue.nameEn
      },
      nationalId: formValue.nationalId,
      phone: formValue.phone,
      role: formValue.role
    };

    this.authService.register(registerRequest).subscribe({
      next: (response) => {
        this.snackBar.open(
          this.languageService.instant('AUTH.REGISTER_SUCCESS'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 3000 }
        );

        // Redirect to dashboard
        this.router.navigate([`/${response.user.role}/dashboard`]);
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open(
          error.message || this.languageService.instant('AUTH.REGISTER_ERROR'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 5000 }
        );
      }
    });
  }
}