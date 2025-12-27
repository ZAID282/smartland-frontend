import { Component, OnInit } from '@angular/core';
import { LanguageService } from './core/services/language.service';
import { ThemeService } from './core/services/theme.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'SmartLand';
  showHeader = true;
  showFooter = true;

  constructor(
    private languageService: LanguageService,
    private themeService: ThemeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialize language and theme
    this.languageService.setLanguage(this.languageService.currentLanguage);
    
    // Hide header/footer on auth pages
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.url;
        this.showHeader = !url.includes('/auth/');
        this.showFooter = !url.includes('/auth/');
      });
  }
}