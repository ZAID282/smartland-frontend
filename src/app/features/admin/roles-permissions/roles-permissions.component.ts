import { Component } from '@angular/core';
import { LanguageService } from 'src/app/core/services/language.service';

@Component({
  selector: 'app-roles-permissions',
  templateUrl: './roles-permissions.component.html',
  styleUrls: ['./roles-permissions.component.scss']
})
export class RolesPermissionsComponent {
  roles = [
    {
      name: 'farmer',
      permissions: ['view_lands', 'request_land', 'view_own_requests', 'cancel_request']
    },
    {
      name: 'landowner',
      permissions: ['add_land', 'edit_land', 'delete_land', 'view_requests', 'approve_request']
    },
    {
      name: 'ministry',
      permissions: ['approve_land', 'reject_land', 'verify_documents', 'manage_government_lands', 'view_all_requests']
    },
    {
      name: 'admin',
      permissions: ['full_access', 'manage_users', 'manage_roles', 'view_reports', 'system_settings']
    }
  ];

  constructor(public languageService: LanguageService) {}
}