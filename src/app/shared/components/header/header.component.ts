import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { ThemeService } from 'src/app/core/services/theme.service';
import { User } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  currentUser$: Observable<User | null>;
  currentLanguage$ = this.languageService.currentLanguage$;
  isDarkMode$ = this.themeService.currentTheme$;

  constructor(
    public authService: AuthService,
    public languageService: LanguageService,
    public themeService: ThemeService,
    private router: Router
  ) {
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {}

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  logout(): void {
    this.authService.logout();
  }

  navigateToDashboard(): void {
    const role = this.authService.userRole;
    if (role) {
      this.router.navigate([`/${role}/dashboard`]);
    }
  }

  getUserName(user: User): string {
    return this.languageService.getLocalizedValue(user.name);
  }
}