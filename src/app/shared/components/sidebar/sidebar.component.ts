import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { User, UserRole } from 'src/app/core/models/user.model';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  roles?: UserRole[];
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  currentUser$: Observable<User | null>;
  userRole: UserRole | null = null;
  
  menuItems: MenuItem[] = [];

  // All possible menu items
  private allMenuItems: { [key in UserRole]: MenuItem[] } = {
    farmer: [
      { icon: 'dashboard', label: 'DASHBOARD.TITLE', route: '/farmer/dashboard' },
      { icon: 'search', label: 'FARMER.BROWSE_LANDS', route: '/farmer/browse-lands' },
      { icon: 'assignment', label: 'REQUEST.MY_REQUESTS', route: '/farmer/my-requests' },
      { icon: 'person', label: 'NAV.PROFILE', route: '/profile' },
      { icon: 'settings', label: 'NAV.SETTINGS', route: '/settings' }
    ],
    landowner: [
      { icon: 'dashboard', label: 'DASHBOARD.TITLE', route: '/landowner/dashboard' },
      { icon: 'landscape', label: 'LAND.MY_LANDS', route: '/landowner/my-lands' },
      { icon: 'add_circle', label: 'LAND.ADD_LAND', route: '/landowner/add-land' },
      { icon: 'mail', label: 'REQUEST.INCOMING_REQUESTS', route: '/landowner/incoming-requests' },
      { icon: 'person', label: 'NAV.PROFILE', route: '/profile' },
      { icon: 'settings', label: 'NAV.SETTINGS', route: '/settings' }
    ],
    ministry: [
      { icon: 'dashboard', label: 'DASHBOARD.TITLE', route: '/ministry/dashboard' },
      { icon: 'pending', label: 'MINISTRY.PENDING_LANDS', route: '/ministry/pending-lands' },
      { icon: 'assignment', label: 'MINISTRY.PENDING_REQUESTS', route: '/ministry/pending-requests' },
      { icon: 'account_balance', label: 'MINISTRY.GOVERNMENT_LANDS', route: '/ministry/government-lands' },
      { icon: 'verified', label: 'MINISTRY.VERIFICATION', route: '/ministry/verification' },
      { icon: 'person', label: 'NAV.PROFILE', route: '/profile' },
      { icon: 'settings', label: 'NAV.SETTINGS', route: '/settings' }
    ],
    admin: [
      { icon: 'dashboard', label: 'DASHBOARD.TITLE', route: '/admin/dashboard' },
      { icon: 'people', label: 'ADMIN.USERS_MANAGEMENT', route: '/admin/users-management' },
      { icon: 'security', label: 'ADMIN.ROLES_PERMISSIONS', route: '/admin/roles-permissions' },
      { icon: 'assessment', label: 'ADMIN.REPORTS', route: '/admin/reports' },
      { icon: 'settings', label: 'ADMIN.SYSTEM_SETTINGS', route: '/admin/settings' }
    ]
  };

  constructor(
    public authService: AuthService,
    public languageService: LanguageService,
    private router: Router
  ) {
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    this.userRole = this.authService.userRole;
    this.loadMenuItems();
  }

  loadMenuItems(): void {
    if (this.userRole) {
      this.menuItems = this.allMenuItems[this.userRole] || [];
    }
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  isActive(route: string): boolean {
    return this.router.url === route || this.router.url.startsWith(route + '/');
  }

  logout(): void {
    this.authService.logout();
  }

  getUserName(user: User): string {
    return this.languageService.getLocalizedValue(user.name);
  }
}