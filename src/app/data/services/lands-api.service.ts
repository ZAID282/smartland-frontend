import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Land, LandFilter } from 'src/app/core/models/land.model';
import { MOCK_LANDS } from '../mock-data/lands.mock';

@Injectable({
  providedIn: 'root'
})
export class LandsApiService {
  private apiUrl = `${environment.apiUrl}/lands`;

  constructor(private http: HttpClient) {}

  /**
   * Get all lands with optional filtering
   */
  getLands(filter?: LandFilter): Observable<Land[]> {
    if (environment.useMockData) {
      return this.getMockLands(filter);
    }

    let params = new HttpParams();
    if (filter) {
      Object.keys(filter).forEach(key => {
        const value = (filter as any)[key];
        if (value !== undefined && value !== null) {
          params = params.set(key, value.toString());
        }
      });
    }

    return this.http.get<Land[]>(this.apiUrl, { params });
  }

  /**
   * Get land by ID
   */
  getLandById(id: string): Observable<Land | undefined> {
    if (environment.useMockData) {
      const land = MOCK_LANDS.find(l => l.id === id);
      return of(land).pipe(delay(500));
    }

    return this.http.get<Land>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get lands by owner ID
   */
  getLandsByOwnerId(ownerId: string): Observable<Land[]> {
    if (environment.useMockData) {
      const lands = MOCK_LANDS.filter(l => l.ownerId === ownerId);
      return of(lands).pipe(delay(500));
    }

    return this.http.get<Land[]>(`${this.apiUrl}/owner/${ownerId}`);
  }

  /**
   * Create new land
   */
  createLand(land: Partial<Land>): Observable<Land> {
    if (environment.useMockData) {
      const newLand: Land = {
        ...land,
        id: 'land-' + Date.now(),
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
        viewCount: 0
      } as Land;

      MOCK_LANDS.push(newLand);
      return of(newLand).pipe(delay(1000));
    }

    return this.http.post<Land>(this.apiUrl, land);
  }

  /**
   * Update land
   */
  updateLand(id: string, land: Partial<Land>): Observable<Land> {
    if (environment.useMockData) {
      const index = MOCK_LANDS.findIndex(l => l.id === id);
      if (index !== -1) {
        MOCK_LANDS[index] = {
          ...MOCK_LANDS[index],
          ...land,
          updatedAt: new Date()
        };
        return of(MOCK_LANDS[index]).pipe(delay(1000));
      }
      throw new Error('Land not found');
    }

    return this.http.put<Land>(`${this.apiUrl}/${id}`, land);
  }

  /**
   * Delete land
   */
  deleteLand(id: string): Observable<void> {
    if (environment.useMockData) {
      const index = MOCK_LANDS.findIndex(l => l.id === id);
      if (index !== -1) {
        MOCK_LANDS.splice(index, 1);
      }
      return of(void 0).pipe(delay(500));
    }

    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Approve land
   */
  approveLand(id: string, approvedBy: string): Observable<Land> {
    if (environment.useMockData) {
      return this.updateLand(id, {
        status: 'approved',
        approvedBy,
        approvedAt: new Date()
      });
    }

    return this.http.post<Land>(`${this.apiUrl}/${id}/approve`, { approvedBy });
  }

  /**
   * Reject land
   */
  rejectLand(id: string, reason: string): Observable<Land> {
    if (environment.useMockData) {
      return this.updateLand(id, {
        status: 'rejected',
        rejectionReason: reason
      });
    }

    return this.http.post<Land>(`${this.apiUrl}/${id}/reject`, { reason });
  }

  /**
   * Get featured lands
   */
  getFeaturedLands(limit: number = 6): Observable<Land[]> {
    if (environment.useMockData) {
      const featured = MOCK_LANDS
        .filter(l => l.featured && l.status === 'approved')
        .slice(0, limit);
      return of(featured).pipe(delay(500));
    }

    return this.http.get<Land[]>(`${this.apiUrl}/featured`, {
      params: { limit: limit.toString() }
    });
  }

  /**
   * Increment view count
   */
  incrementViewCount(id: string): Observable<void> {
    if (environment.useMockData) {
      const land = MOCK_LANDS.find(l => l.id === id);
      if (land) {
        land.viewCount = (land.viewCount || 0) + 1;
      }
      return of(void 0).pipe(delay(100));
    }

    return this.http.post<void>(`${this.apiUrl}/${id}/view`, {});
  }

  // ============= Private Methods =============

  private getMockLands(filter?: LandFilter): Observable<Land[]> {
    let filtered = [...MOCK_LANDS];

    if (filter) {
      if (filter.governorate) {
        filtered = filtered.filter(l => l.location.governorate === filter.governorate);
      }
      if (filter.city) {
        filtered = filtered.filter(l => l.location.city === filter.city);
      }
      if (filter.minArea) {
        filtered = filtered.filter(l => l.area >= filter.minArea!);
      }
      if (filter.maxArea) {
        filtered = filtered.filter(l => l.area <= filter.maxArea!);
      }
      if (filter.minPrice) {
        filtered = filtered.filter(l => l.price >= filter.minPrice!);
      }
      if (filter.maxPrice) {
        filtered = filtered.filter(l => l.price <= filter.maxPrice!);
      }
      if (filter.priceType) {
        filtered = filtered.filter(l => l.priceType === filter.priceType);
      }
      if (filter.landType) {
        filtered = filtered.filter(l => l.landType === filter.landType);
      }
      if (filter.waterSource !== undefined) {
        filtered = filtered.filter(l => l.waterSource === filter.waterSource);
      }
      if (filter.electricity !== undefined) {
        filtered = filtered.filter(l => l.electricity === filter.electricity);
      }
      if (filter.roadAccess !== undefined) {
        filtered = filtered.filter(l => l.roadAccess === filter.roadAccess);
      }
      if (filter.status) {
        filtered = filtered.filter(l => l.status === filter.status);
      }
      if (filter.searchTerm) {
        const term = filter.searchTerm.toLowerCase();
        filtered = filtered.filter(l => 
          l.title.ar.toLowerCase().includes(term) ||
          l.title.en.toLowerCase().includes(term) ||
          l.description.ar.toLowerCase().includes(term) ||
          l.description.en.toLowerCase().includes(term)
        );
      }
    }

    return of(filtered).pipe(delay(800));
  }
}