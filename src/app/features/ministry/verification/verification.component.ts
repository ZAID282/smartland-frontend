import { Component } from '@angular/core';

@Component({
  selector: 'app-verification',
  template: `
    <div class="page-container">
      <h1>{{ 'MINISTRY.VERIFICATION' | translate }}</h1>
      <p>{{ 'MINISTRY.VERIFICATION_SUBTITLE' | translate }}</p>
      <app-empty-state icon="verified" 
                       [title]="'MINISTRY.COMING_SOON' | translate">
      </app-empty-state>
    </div>
  `,
  styles: [`
    .page-container {
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }
  `]
})
export class VerificationComponent {}