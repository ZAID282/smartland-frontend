import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from 'src/app/core/services/language.service';
import { StatisticsApiService, DashboardStats } from 'src/app/data/services/statistics-api.service';
import { UsersApiService } from 'src/app/data/services/users-api.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  stats: DashboardStats | null = null;
  userStats: any = null;

  // Chart data
  landsChartData: any[] = [];
  requestsChartData: any[] = [];
  monthlyChartData: any[] = [];

  constructor(
    public languageService: LanguageService,
    private statisticsService: StatisticsApiService,
    private usersService: UsersApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;

    // Load statistics
    this.statisticsService.getDashboardStats('admin').subscribe({
      next: (stats) => {
        this.stats = stats;
        this.loading = false;
      },
      error: (error) => console.error('Error loading stats:', error)
    });

    // Load user statistics
    this.usersService.getUserStats().subscribe({
      next: (userStats) => {
        this.userStats = userStats;
      },
      error: (error) => console.error('Error loading user stats:', error)
    });

    // Load chart data
    this.loadChartData();
  }

  loadChartData(): void {
    // Lands by governorate
    this.statisticsService.getLandsByGovernorate().subscribe({
      next: (data) => {
        this.landsChartData = data;
      }
    });

    // Requests by status
    this.statisticsService.getRequestsByStatus().subscribe({
      next: (data) => {
        this.requestsChartData = data;
      }
    });

    // Monthly statistics
    this.statisticsService.getMonthlyStats().subscribe({
      next: (data) => {
        this.monthlyChartData = data;
      }
    });
  }

  navigateTo(route: string): void {
    this.router.navigate([`/admin/${route}`]);
  }
}