import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LanguageService } from 'src/app/core/services/language.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  settingsForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    public languageService: LanguageService
  ) {
    this.settingsForm = this.fb.group({
      siteName: ['SmartLand'],
      siteEmail: ['admin@smartland.jo'],
      maintenanceMode: [false],
      allowRegistration: [true],
      requireEmailVerification: [true],
      defaultLanguage: ['ar'],
      itemsPerPage: [10]
    });
  }

  saveSettings(): void {
    this.snackBar.open(
      this.languageService.instant('ADMIN.SETTINGS_SAVED'),
      this.languageService.instant('COMMON.CLOSE'),
      { duration: 3000 }
    );
  }
}