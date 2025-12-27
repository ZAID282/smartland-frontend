import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { MinistryRoutingModule } from './ministry-routing.module';

import { DashboardComponent } from './dashboard/dashboard.component';
import { PendingLandsComponent } from './pending-lands/pending-lands.component';
import { PendingRequestsComponent } from './pending-requests/pending-requests.component';
import { GovernmentLandsComponent } from './government-lands/government-lands.component';
import { VerificationComponent } from './verification/verification.component';
import { MaterialModule } from "src/app/shared/material.module";

@NgModule({
  declarations: [
    DashboardComponent,
    PendingLandsComponent,
    PendingRequestsComponent,
    GovernmentLandsComponent,
    VerificationComponent
  ],
  imports: [
    SharedModule,
    MinistryRoutingModule,
    MaterialModule
]
})
export class MinistryModule { }