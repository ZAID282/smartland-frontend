import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { BrowseLandsComponent } from './browse-lands/browse-lands.component';
import { LandDetailsComponent } from './land-details/land-details.component';
import { MyRequestsComponent } from './my-requests/my-requests.component';
import { RequestLandComponent } from './request-land/request-land.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'browse-lands', component: BrowseLandsComponent },
  { path: 'land-details/:id', component: LandDetailsComponent },
  { path: 'my-requests', component: MyRequestsComponent },
  { path: 'request-land/:landId', component: RequestLandComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FarmerRoutingModule { }