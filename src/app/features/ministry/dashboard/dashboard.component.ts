import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from 'src/app/core/services/language.service';
import { StatisticsApiService } from 'src/app/data/services/statistics-api.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { RequestsApiService } from 'src/app/data/services/requests-api.service';

@Component({
  selector: 'app-ministry-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  stats: any = {};

  constructor(
    public languageService: LanguageService,
    private statisticsService: StatisticsApiService,
    private landsService: LandsApiService,
    private requestsService: RequestsApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;

    this.statisticsService.getDashboardStats('ministry').subscribe({
      next: (stats) => {
        this.stats = stats;
        this.loading = false;
      }
    });
  }

  navigateTo(route: string): void {
    this.router.navigate([`/ministry/${route}`]);
  }
}