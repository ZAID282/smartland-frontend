import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const allowedRoles = route.data['roles'] as UserRole[];
    
    if (!this.authService.isLoggedIn) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    if (this.authService.hasRole(allowedRoles)) {
      return true;
    }

    // User doesn't have required role, redirect to appropriate dashboard
    this.redirectToDashboard();
    return false;
  }

  private redirectToDashboard(): void {
    const role = this.authService.userRole;
    
    switch (role) {
      case 'farmer':
        this.router.navigate(['/farmer/dashboard']);
        break;
      case 'landowner':
        this.router.navigate(['/landowner/dashboard']);
        break;
      case 'ministry':
        this.router.navigate(['/ministry/dashboard']);
        break;
      case 'admin':
        this.router.navigate(['/admin/dashboard']);
        break;
      default:
        this.router.navigate(['/']);
    }
  }
}