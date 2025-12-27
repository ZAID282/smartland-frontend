import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PendingLandsComponent } from './pending-lands/pending-lands.component';
import { PendingRequestsComponent } from './pending-requests/pending-requests.component';
import { GovernmentLandsComponent } from './government-lands/government-lands.component';
import { VerificationComponent } from './verification/verification.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'pending-lands', component: PendingLandsComponent },
  { path: 'pending-requests', component: PendingRequestsComponent },
  { path: 'government-lands', component: GovernmentLandsComponent },
  { path: 'verification', component: VerificationComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MinistryRoutingModule { }