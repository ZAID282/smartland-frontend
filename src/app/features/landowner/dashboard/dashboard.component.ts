import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { RequestsApiService } from 'src/app/data/services/requests-api.service';
import { Land } from 'src/app/core/models/land.model';
import { LandRequest } from 'src/app/core/models/request.model';

@Component({
  selector: 'app-landowner-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  myLands: Land[] = [];
  incomingRequests: LandRequest[] = [];
  currentUserId: string = '';

  stats = {
    totalLands: 0,
    pendingLands: 0,
    approvedLands: 0,
    totalRequests: 0,
    pendingRequests: 0
  };

  constructor(
    public authService: AuthService,
    public languageService: LanguageService,
    private landsService: LandsApiService,
    private requestsService: RequestsApiService,
    private router: Router
  ) {
    this.currentUserId = this.authService.currentUserValue?.id || '';
  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;

    // Load my lands
    this.landsService.getLandsByOwnerId(this.currentUserId).subscribe({
      next: (lands) => {
        this.myLands = lands;
        this.calculateStats();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading lands:', error);
        this.loading = false;
      }
    });

    // Load incoming requests for all my lands
    // In a real app, you'd have an endpoint for this
    this.loadIncomingRequests();
  }

  loadIncomingRequests(): void {
    // For now, load all requests and filter by my lands
    this.requestsService.getRequests().subscribe({
      next: (requests) => {
        const myLandIds = this.myLands.map(l => l.id);
        this.incomingRequests = requests.filter(r => myLandIds.includes(r.landId));
        this.calculateStats();
      },
      error: (error) => console.error('Error loading requests:', error)
    });
  }

  calculateStats(): void {
    this.stats.totalLands = this.myLands.length;
    this.stats.pendingLands = this.myLands.filter(l => l.status === 'pending').length;
    this.stats.approvedLands = this.myLands.filter(l => l.status === 'approved').length;
    this.stats.totalRequests = this.incomingRequests.length;
    this.stats.pendingRequests = this.incomingRequests.filter(r => r.status === 'pending').length;
  }

  addLand(): void {
    this.router.navigate(['/landowner/add-land']);
  }

  viewLand(landId: string): void {
    this.router.navigate(['/landowner/edit-land', landId]);
  }

  viewAllLands(): void {
    this.router.navigate(['/landowner/my-lands']);
  }

  viewAllRequests(): void {
    this.router.navigate(['/landowner/incoming-requests']);
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'pending': 'warn',
      'approved': 'primary',
      'rejected': 'warn',
      'available': 'primary'
    };
    return colors[status] || '';
  }
}