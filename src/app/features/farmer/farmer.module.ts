import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { FarmerRoutingModule } from './farmer-routing.module';

import { DashboardComponent } from './dashboard/dashboard.component';
import { BrowseLandsComponent } from './browse-lands/browse-lands.component';
import { LandDetailsComponent } from './land-details/land-details.component';
import { MyRequestsComponent } from './my-requests/my-requests.component';
import { RequestLandComponent } from './request-land/request-land.component';

@NgModule({
  declarations: [
    DashboardComponent,
    BrowseLandsComponent,
    LandDetailsComponent,
    MyRequestsComponent,
    RequestLandComponent
  ],
  imports: [
    SharedModule,
    FarmerRoutingModule
  ]
})
export class FarmerModule { }