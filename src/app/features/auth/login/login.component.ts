// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router, ActivatedRoute } from '@angular/router';
// import { AuthService } from 'src/app/core/services/auth.service';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { LanguageService } from 'src/app/core/services/language.service';
// import { UserRole } from 'src/app/core/models/user.model';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })
// export class LoginComponent implements OnInit {
//   loginForm: FormGroup;
//   loading = false;
//   hidePassword = true;
//   returnUrl: string = '/';

//   constructor(
//     private fb: FormBuilder,
//     private authService: AuthService,
//     private router: Router,
//     private route: ActivatedRoute,
//     private snackBar: MatSnackBar,
//     private languageService: LanguageService
//   ) {
//     // Redirect if already logged in
//     if (this.authService.isLoggedIn) {
//       this.redirectToDashboard();
//     }

//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]],
//       rememberMe: [false]
//     });
//   }

//   ngOnInit(): void {
//     // Get return url from route parameters or default to '/'
//     this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
//   }

//   onSubmit(): void {
//     debugger;
//     if (this.loginForm.invalid) {
//       this.loginForm.markAllAsTouched();
//       return;
//     }

//     this.loading = true;

//     this.authService.login(this.loginForm.value).subscribe({
//       next: (response) => {
//         this.snackBar.open(
//           this.languageService.instant('AUTH.LOGIN_SUCCESS'),
//           this.languageService.instant('COMMON.CLOSE'),
//           { duration: 3000 }
//         );

//         // Redirect based on role after ensuring auth state is updated
//         setTimeout(() => {
//           this.redirectToDashboard(response.user.role);
//         }, 100);
//       },
//       error: (error) => {
//         this.loading = false;
//         this.snackBar.open(
//           error.message || this.languageService.instant('AUTH.LOGIN_ERROR'),
//           this.languageService.instant('COMMON.CLOSE'),
//           { duration: 5000 }
//         );
//       }
//     });
//   }

//   private redirectToDashboard(role?: UserRole): void {
//     const userRole = role || this.authService.userRole;
    
//     if (this.returnUrl && this.returnUrl !== '/') {
//       // Ensure returnUrl starts with '/'
//       const url = this.returnUrl.startsWith('/') ? this.returnUrl : `/${this.returnUrl}`;
//       console.log('Redirecting to:', url);
//       this.router.navigateByUrl(url).then(success => {
//         console.log('Navigation success:', success);
//       }).catch(err => {
//         console.error('Navigation error:', err);
//       });
//     } else if (userRole) {
//       this.router.navigate([`/${userRole}/dashboard`]);
//     } else {
//       this.router.navigate(['/']);
//     }
//   }

//   // Quick login for demo
//   quickLogin(email: string): void {
//     this.loginForm.patchValue({
//       email: email,
//       password: 'password123'
//     });
//   }
// }



import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LanguageService } from 'src/app/core/services/language.service';
import { UserRole } from 'src/app/core/models/user.model';
import { Subject, takeUntil, finalize } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  loginForm: FormGroup;
  loading = false;
  hidePassword = true;
  returnUrl: string = '/';
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar,
    private languageService: LanguageService
  ) {
    // Redirect if already logged in
    if (this.authService.isLoggedIn) {
      this.redirectToDashboard();
    }

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  ngOnInit(): void {
    // Get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.authService.login(this.loginForm.value)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false) // ✅ دائماً إيقاف loading
      )
      .subscribe({
        next: (response) => {
          this.snackBar.open(
            this.languageService.instant('AUTH.LOGIN_SUCCESS'),
            this.languageService.instant('COMMON.CLOSE'),
            { duration: 3000 }
          );

          // Redirect based on role
          this.redirectToDashboard(response.user.role);
        },
        error: (error) => {
          this.snackBar.open(
            error.message || this.languageService.instant('AUTH.LOGIN_ERROR'),
            this.languageService.instant('COMMON.CLOSE'),
            { duration: 5000 }
          );
        }
      });
  }

  private redirectToDashboard(role?: UserRole): void {
    // Use setTimeout to ensure AuthService state is fully updated
    setTimeout(() => {
      const userRole = role || this.authService.userRole;
      console.log('Final redirect - userRole:', userRole, 'returnUrl:', this.returnUrl);
      
      if (this.returnUrl && this.returnUrl !== '/') {
        // Ensure returnUrl starts with '/'
        const url = this.returnUrl.startsWith('/') ? this.returnUrl : `/${this.returnUrl}`;
        this.router.navigateByUrl(url);
      } else if (userRole) {
        this.router.navigate([`/${userRole}/dashboard`]);
      } else {
        this.router.navigate(['/']);
      }
    }, 0);
  }

  // Quick login for demo
  quickLogin(email: string): void {
    this.loginForm.patchValue({
      email: email,
      password: 'password123'
    });
  }
}