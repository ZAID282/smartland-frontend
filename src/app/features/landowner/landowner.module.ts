import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { LandownerRoutingModule } from './landowner-routing.module';

import { DashboardComponent } from './dashboard/dashboard.component';
import { MyLandsComponent } from './my-lands/my-lands.component';
import { AddLandComponent } from './add-land/add-land.component';
import { EditLandComponent } from './edit-land/edit-land.component';
import { IncomingRequestsComponent, RequestDetailsDialogComponent } from './incoming-requests/incoming-requests.component';

@NgModule({
  declarations: [
    DashboardComponent,
    MyLandsComponent,
    AddLandComponent,
    EditLandComponent,
    IncomingRequestsComponent,
    RequestDetailsDialogComponent
  ],
  imports: [
    SharedModule,
    LandownerRoutingModule
  ]
})
export class LandownerModule { }