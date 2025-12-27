import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { MOCK_LANDS } from '../mock-data/lands.mock';
import { MOCK_REQUESTS } from '../mock-data/requests.mock';
import { MOCK_USERS } from '../mock-data/users.mock';

export interface DashboardStats {
  totalLands: number;
  availableLands: number;
  pendingLands: number;
  approvedLands: number;
  totalRequests: number;
  pendingRequests: number;
  approvedRequests: number;
  rejectedRequests: number;
  totalUsers: number;
  farmers: number;
  landowners: number;
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: 'land_added' | 'land_approved' | 'request_created' | 'request_approved' | 'user_registered';
  description: { ar: string; en: string };
  date: Date;
  icon: string;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class StatisticsApiService {
  private apiUrl = `${environment.apiUrl}/statistics`;

  constructor(private http: HttpClient) {}

  /**
   * Get dashboard statistics
   */
  getDashboardStats(role: string): Observable<DashboardStats> {
    if (environment.useMockData) {
      return this.getMockDashboardStats(role);
    }

    return this.http.get<DashboardStats>(`${this.apiUrl}/dashboard/${role}`);
  }

  /**
   * Get lands by governorate
   */
  getLandsByGovernorate(): Observable<any[]> {
    if (environment.useMockData) {
      const governorates = new Map<string, number>();
      
      MOCK_LANDS.forEach(land => {
        const gov = land.location.governorate;
        governorates.set(gov, (governorates.get(gov) || 0) + 1);
      });

      const data = Array.from(governorates.entries()).map(([name, value]) => ({
        name,
        value
      }));

      return of(data).pipe(delay(500));
    }

    return this.http.get<any[]>(`${this.apiUrl}/lands-by-governorate`);
  }

  /**
   * Get requests by status
   */
  getRequestsByStatus(): Observable<any[]> {
    if (environment.useMockData) {
      const statuses = new Map<string, number>();
      
      MOCK_REQUESTS.forEach(req => {
        statuses.set(req.status, (statuses.get(req.status) || 0) + 1);
      });

      const data = Array.from(statuses.entries()).map(([name, value]) => ({
        name,
        value
      }));

      return of(data).pipe(delay(500));
    }

    return this.http.get<any[]>(`${this.apiUrl}/requests-by-status`);
  }

  /**
   * Get monthly statistics
   */
  getMonthlyStats(): Observable<any[]> {
    if (environment.useMockData) {
      // Generate mock monthly data
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const data = months.map(month => ({
        month,
        lands: Math.floor(Math.random() * 20) + 10,
        requests: Math.floor(Math.random() * 15) + 5
      }));

      return of(data).pipe(delay(500));
    }

    return this.http.get<any[]>(`${this.apiUrl}/monthly`);
  }

  // ============= Private Methods =============

  private getMockDashboardStats(role: string): Observable<DashboardStats> {
    const stats: DashboardStats = {
      totalLands: MOCK_LANDS.length,
      availableLands: MOCK_LANDS.filter(l => l.status === 'available').length,
      pendingLands: MOCK_LANDS.filter(l => l.status === 'pending').length,
      approvedLands: MOCK_LANDS.filter(l => l.status === 'approved').length,
      totalRequests: MOCK_REQUESTS.length,
      pendingRequests: MOCK_REQUESTS.filter(r => r.status === 'pending').length,
      approvedRequests: MOCK_REQUESTS.filter(r => r.status === 'approved').length,
      rejectedRequests: MOCK_REQUESTS.filter(r => r.status === 'rejected').length,
      totalUsers: MOCK_USERS.length,
      farmers: MOCK_USERS.filter(u => u.role === 'farmer').length,
      landowners: MOCK_USERS.filter(u => u.role === 'landowner').length,
      recentActivity: this.generateRecentActivity()
    };

    return of(stats).pipe(delay(800));
  }

  private generateRecentActivity(): ActivityItem[] {
    const activities: ActivityItem[] = [
      {
        id: '1',
        type: 'land_added',
        description: {
          ar: 'تم إضافة أرض جديدة في البلقاء',
          en: 'New land added in Balqa'
        },
        date: new Date('2025-01-08'),
        icon: 'add_circle',
        color: 'primary'
      },
      {
        id: '2',
        type: 'request_approved',
        description: {
          ar: 'تمت الموافقة على طلب تضمين أرض',
          en: 'Land investment request approved'
        },
        date: new Date('2025-01-07'),
        icon: 'check_circle',
        color: 'success'
      },
      {
        id: '3',
        type: 'land_approved',
        description: {
          ar: 'تمت الموافقة على أرض في إربد',
          en: 'Land approved in Irbid'
        },
        date: new Date('2025-01-06'),
        icon: 'verified',
        color: 'success'
      },
      {
        id: '4',
        type: 'user_registered',
        description: {
          ar: 'مستخدم جديد سجل في النظام',
          en: 'New user registered'
        },
        date: new Date('2025-01-05'),
        icon: 'person_add',
        color: 'info'
      },
      {
        id: '5',
        type: 'request_created',
        description: {
          ar: 'طلب جديد لتضمين أرض',
          en: 'New land investment request'
        },
        date: new Date('2025-01-04'),
        icon: 'assignment',
        color: 'warning'
      }
    ];

    return activities;
  }
}