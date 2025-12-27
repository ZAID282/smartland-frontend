import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MyLandsComponent } from './my-lands/my-lands.component';
import { AddLandComponent } from './add-land/add-land.component';
import { EditLandComponent } from './edit-land/edit-land.component';
import { IncomingRequestsComponent } from './incoming-requests/incoming-requests.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'my-lands', component: MyLandsComponent },
  { path: 'add-land', component: AddLandComponent },
  { path: 'edit-land/:id', component: EditLandComponent },
  { path: 'incoming-requests', component: IncomingRequestsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandownerRoutingModule { }