import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LanguageService } from 'src/app/core/services/language.service';
import { UsersApiService } from 'src/app/data/services/users-api.service';
import { User, UserRole } from 'src/app/core/models/user.model';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-users-management',
  templateUrl: './users-management.component.html',
  styleUrls: ['./users-management.component.scss']
})
export class UsersManagementComponent implements OnInit {
  loading = true;
  users: User[] = [];
  filteredUsers: User[] = [];
  
  filterRole: string = 'all';
  searchTerm: string = '';
  
  roles = ['all', 'farmer', 'landowner', 'ministry', 'admin'];
  displayedColumns: string[] = ['name', 'email', 'role', 'nationalId', 'verified', 'active', 'createdAt', 'actions'];

  constructor(
    private usersService: UsersApiService,
    public languageService: LanguageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;

    this.usersService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.applyFilters();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    let filtered = [...this.users];

    // Filter by role
    if (this.filterRole !== 'all') {
      filtered = filtered.filter(u => u.role === this.filterRole);
    }

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(u => 
        this.languageService.getLocalizedValue(u.name).toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        u.nationalId.includes(term)
      );
    }

    this.filteredUsers = filtered;
  }

  toggleUserStatus(user: User): void {
    const action = user.isActive ? 'ADMIN.DEACTIVATE' : 'ADMIN.ACTIVATE';
    
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: `${action}_USER`,
        message: `${action}_USER_CONFIRM`,
        confirmText: action,
        confirmColor: user.isActive ? 'warn' : 'primary'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.usersService.toggleUserStatus(user.id).subscribe({
          next: () => {
            this.snackBar.open(
              this.languageService.instant(`${action}_SUCCESS`),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 3000 }
            );
            this.loadUsers();
          },
          error: (error) => console.error('Error toggling user status:', error)
        });
      }
    });
  }

  verifyUser(user: User): void {
    this.usersService.verifyUser(user.id).subscribe({
      next: () => {
        this.snackBar.open(
          this.languageService.instant('ADMIN.VERIFIED_SUCCESS'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 3000 }
        );
        this.loadUsers();
      },
      error: (error) => console.error('Error verifying user:', error)
    });
  }

  deleteUser(user: User): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'ADMIN.DELETE_USER',
        message: 'ADMIN.DELETE_USER_CONFIRM',
        confirmText: 'COMMON.DELETE',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.usersService.deleteUser(user.id).subscribe({
          next: () => {
            this.snackBar.open(
              this.languageService.instant('ADMIN.USER_DELETED'),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 3000 }
            );
            this.loadUsers();
          },
          error: (error) => console.error('Error deleting user:', error)
        });
      }
    });
  }

  getRoleColor(role: UserRole): string {
    const colors: { [key in UserRole]: string } = {
      'farmer': 'primary',
      'landowner': 'accent',
      'ministry': 'primary',
      'admin': 'warn'
    };
    return colors[role];
  }

  getUserCount(role: string): number {
    if (role === 'all') return this.users.length;
    return this.users.filter(u => u.role === role).length;
  }
}