import { Component } from '@angular/core';

@Component({
  selector: 'app-government-lands',
  template: `
    <div class="page-container">
      <h1>{{ 'MINISTRY.GOVERNMENT_LANDS' | translate }}</h1>
      <p>{{ 'MINISTRY.GOVERNMENT_LANDS_SUBTITLE' | translate }}</p>
      <app-empty-state icon="account_balance" 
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
export class GovernmentLandsComponent {}