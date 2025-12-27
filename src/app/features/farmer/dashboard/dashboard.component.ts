import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { StatisticsApiService, DashboardStats } from 'src/app/data/services/statistics-api.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { RequestsApiService } from 'src/app/data/services/requests-api.service';
import { Land } from 'src/app/core/models/land.model';
import { LandRequest } from 'src/app/core/models/request.model';

@Component({
  selector: 'app-farmer-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  stats: DashboardStats | null = null;
  featuredLands: Land[] = [];
  myRequests: LandRequest[] = [];
  currentUserId: string = '';

  get approvedRequestsCount(): number {
    return this.myRequests.filter(r => r.status === 'approved').length;
  }

  get pendingRequestsCount(): number {
    return this.myRequests.filter(r => r.status === 'pending').length;
  }

  constructor(
    public authService: AuthService,
    public languageService: LanguageService,
    private statisticsService: StatisticsApiService,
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

    // Load statistics
    this.statisticsService.getDashboardStats('farmer').subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: (error) => console.error('Error loading stats:', error)
    });

    // Load featured lands
    this.landsService.getFeaturedLands(6).subscribe({
      next: (lands) => {
        this.featuredLands = lands;
      },
      error: (error) => console.error('Error loading featured lands:', error)
    });

    // Load my requests
    this.requestsService.getRequestsByFarmerId(this.currentUserId).subscribe({
      next: (requests) => {
        this.myRequests = requests.slice(0, 5); // Get last 5
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading requests:', error);
        this.loading = false;
      }
    });
  }

  viewLand(landId: string): void {
    this.router.navigate(['/farmer/land-details', landId]);
  }

  browseLands(): void {
    this.router.navigate(['/farmer/browse-lands']);
  }

  viewAllRequests(): void {
    this.router.navigate(['/farmer/my-requests']);
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'pending': 'warn',
      'approved': 'primary',
      'rejected': 'warn',
      'under_review': 'accent',
      'cancelled': ''
    };
    return colors[status] || '';
  }
}