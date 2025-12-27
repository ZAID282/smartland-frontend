import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

const routes: Routes = [
  // Public Routes
  {
    path: '',
    loadChildren: () => import('./features/public/public.module').then(m => m.PublicModule)
  },

  // Auth Routes
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },

  // Farmer Routes
  {
    path: 'farmer',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['farmer'] },
    loadChildren: () => import('./features/farmer/farmer.module').then(m => m.FarmerModule)
  },

  // Landowner Routes
  {
    path: 'landowner',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['landowner'] },
    loadChildren: () => import('./features/landowner/landowner.module').then(m => m.LandownerModule)
  },

  // Ministry Routes
  {
    path: 'ministry',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ministry'] },
    loadChildren: () => import('./features/ministry/ministry.module').then(m => m.MinistryModule)
  },

  // Admin Routes
  {
    path: 'admin',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['admin'] },
    loadChildren: () => import('./features/admin/admin.module').then(m => m.AdminModule)
  },

  // Wildcard Route
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled',
    scrollOffset: [0, 64]
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }