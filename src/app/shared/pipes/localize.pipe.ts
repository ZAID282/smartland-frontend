import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from 'src/app/core/services/language.service';

@Pipe({
  name: 'localize',
  pure: false
})
export class LocalizePipe implements PipeTransform {
  constructor(private languageService: LanguageService) {}

  transform(value: { ar: string; en: string } | undefined): string {
    return this.languageService.getLocalizedValue(value);
  }
}