import { Component, OnInit } from '@angular/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { StatisticsApiService } from 'src/app/data/services/statistics-api.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  loading = true;
  
  // Report data
  landsByGovernorate: any[] = [];
  requestsByStatus: any[] = [];
  monthlyStats: any[] = [];
  
  // Selected report type
  selectedReport: string = 'overview';
  
  // Computed values
  get totalLands(): number {
    return this.landsByGovernorate.reduce((sum, item) => sum + item.value, 0);
  }
  
  get totalRequests(): number {
    return this.requestsByStatus.reduce((sum, item) => sum + item.value, 0);
  }
  
  get activeUsers(): number {
    return this.monthlyStats.length * 15;
  }
  
  getPercentage(value: number, total: number): string {
    return ((value / total) * 100).toFixed(1);
  }
  
  constructor(
    public languageService: LanguageService,
    private statisticsService: StatisticsApiService
  ) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.loading = true;

    this.statisticsService.getLandsByGovernorate().subscribe({
      next: (data) => {
        this.landsByGovernorate = data;
      }
    });

    this.statisticsService.getRequestsByStatus().subscribe({
      next: (data) => {
        this.requestsByStatus = data;
      }
    });

    this.statisticsService.getMonthlyStats().subscribe({
      next: (data) => {
        this.monthlyStats = data;
        this.loading = false;
      }
    });
  }

  exportReport(type: string): void {
    // Simulate export
    alert(`Exporting ${type} report...`);
  }

  printReport(): void {
    window.print();
  }
}