import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export type Language = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject: BehaviorSubject<Language>;
  public currentLanguage$: Observable<Language>;

  constructor(private translate: TranslateService) {
    // Get stored language or use default
    const storedLang = localStorage.getItem(environment.langKey) as Language;
    const defaultLang = (storedLang || environment.defaultLanguage) as Language;
    
    this.currentLanguageSubject = new BehaviorSubject<Language>(defaultLang);
    this.currentLanguage$ = this.currentLanguageSubject.asObservable();
    
    // Setup translate service
    this.translate.addLangs(environment.supportedLanguages);
    this.translate.setDefaultLang(environment.defaultLanguage);
    this.setLanguage(defaultLang);
  }

  /**
   * Get current language
   */
  get currentLanguage(): Language {
    return this.currentLanguageSubject.value;
  }

  /**
   * Get current direction
   */
  get currentDirection(): Direction {
    return this.currentLanguage === 'ar' ? 'rtl' : 'ltr';
  }

  /**
   * Check if current language is RTL
   */
  get isRtl(): boolean {
    return this.currentLanguage === 'ar';
  }

  /**
   * Set language
   */
  setLanguage(lang: Language): void {
    this.translate.use(lang);
    localStorage.setItem(environment.langKey, lang);
    this.currentLanguageSubject.next(lang);
    
    // Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = this.currentDirection;
    
    // Update body class for styling
    document.body.classList.remove('rtl', 'ltr');
    document.body.classList.add(this.currentDirection);
  }

  /**
   * Toggle between languages
   */
  toggleLanguage(): void {
    const newLang: Language = this.currentLanguage === 'ar' ? 'en' : 'ar';
    this.setLanguage(newLang);
  }

  /**
   * Get translation with current language
   */
  getTranslation(key: string): Observable<string> {
    return this.translate.get(key);
  }

  /**
   * Get instant translation
   */
  instant(key: string): string {
    return this.translate.instant(key);
  }

  /**
   * Get localized value from object
   */
  getLocalizedValue(obj: { ar: string; en: string } | undefined): string {
    if (!obj) return '';
    return this.currentLanguage === 'ar' ? obj.ar : obj.en;
  }
}