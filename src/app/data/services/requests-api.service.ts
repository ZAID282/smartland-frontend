import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { LandRequest, RequestFilter } from 'src/app/core/models/request.model';
import { MOCK_REQUESTS } from '../mock-data/requests.mock';
import { MOCK_LANDS } from '../mock-data/lands.mock';
import { MOCK_USERS } from '../mock-data/users.mock';

@Injectable({
  providedIn: 'root'
})
export class RequestsApiService {
  private apiUrl = `${environment.apiUrl}/requests`;

  constructor(private http: HttpClient) {}

  /**
   * Get all requests with optional filtering
   */
  getRequests(filter?: RequestFilter): Observable<LandRequest[]> {
    if (environment.useMockData) {
      return this.getMockRequests(filter);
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

    return this.http.get<LandRequest[]>(this.apiUrl, { params });
  }

  /**
   * Get request by ID
   */
  getRequestById(id: string): Observable<LandRequest | undefined> {
    if (environment.useMockData) {
      const request = MOCK_REQUESTS.find(r => r.id === id);
      if (request) {
        // Populate land and farmer data
        request.land = MOCK_LANDS.find(l => l.id === request.landId);
        request.farmer = MOCK_USERS.find(u => u.id === request.farmerId);
        if (request.reviewedBy) {
          request.reviewer = MOCK_USERS.find(u => u.id === request.reviewedBy);
        }
      }
      return of(request).pipe(delay(500));
    }

    return this.http.get<LandRequest>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get requests by farmer ID
   */
  getRequestsByFarmerId(farmerId: string): Observable<LandRequest[]> {
    if (environment.useMockData) {
      const requests = MOCK_REQUESTS.filter(r => r.farmerId === farmerId);
      // Populate land data
      requests.forEach(req => {
        req.land = MOCK_LANDS.find(l => l.id === req.landId);
      });
      return of(requests).pipe(delay(500));
    }

    return this.http.get<LandRequest[]>(`${this.apiUrl}/farmer/${farmerId}`);
  }

  /**
   * Get requests by land ID
   */
  getRequestsByLandId(landId: string): Observable<LandRequest[]> {
    if (environment.useMockData) {
      const requests = MOCK_REQUESTS.filter(r => r.landId === landId);
      // Populate farmer data
      requests.forEach(req => {
        req.farmer = MOCK_USERS.find(u => u.id === req.farmerId);
      });
      return of(requests).pipe(delay(500));
    }

    return this.http.get<LandRequest[]>(`${this.apiUrl}/land/${landId}`);
  }

  /**
   * Create new request
   */
  createRequest(request: Partial<LandRequest>): Observable<LandRequest> {
    if (environment.useMockData) {
      const newRequest: LandRequest = {
        ...request,
        id: 'req-' + Date.now(),
        status: 'pending',
        createdAt: new Date()
      } as LandRequest;

      MOCK_REQUESTS.push(newRequest);
      return of(newRequest).pipe(delay(1000));
    }

    return this.http.post<LandRequest>(this.apiUrl, request);
  }

  /**
   * Update request
   */
  updateRequest(id: string, request: Partial<LandRequest>): Observable<LandRequest> {
    if (environment.useMockData) {
      const index = MOCK_REQUESTS.findIndex(r => r.id === id);
      if (index !== -1) {
        MOCK_REQUESTS[index] = {
          ...MOCK_REQUESTS[index],
          ...request
        };
        return of(MOCK_REQUESTS[index]).pipe(delay(1000));
      }
      throw new Error('Request not found');
    }

    return this.http.put<LandRequest>(`${this.apiUrl}/${id}`, request);
  }

  /**
   * Approve request
   */
  approveRequest(id: string, reviewedBy: string, notes?: string): Observable<LandRequest> {
    if (environment.useMockData) {
      return this.updateRequest(id, {
        status: 'approved',
        reviewedBy,
        reviewedAt: new Date(),
        notes
      });
    }

    return this.http.post<LandRequest>(`${this.apiUrl}/${id}/approve`, { reviewedBy, notes });
  }

  /**
   * Reject request
   */
  rejectRequest(id: string, reviewedBy: string, reason: string): Observable<LandRequest> {
    if (environment.useMockData) {
      return this.updateRequest(id, {
        status: 'rejected',
        reviewedBy,
        reviewedAt: new Date(),
        rejectionReason: reason
      });
    }

    return this.http.post<LandRequest>(`${this.apiUrl}/${id}/reject`, { reviewedBy, reason });
  }

  /**
   * Cancel request
   */
  cancelRequest(id: string): Observable<LandRequest> {
    if (environment.useMockData) {
      return this.updateRequest(id, { status: 'cancelled' });
    }

    return this.http.post<LandRequest>(`${this.apiUrl}/${id}/cancel`, {});
  }

  /**
   * Delete request
   */
  deleteRequest(id: string): Observable<void> {
    if (environment.useMockData) {
      const index = MOCK_REQUESTS.findIndex(r => r.id === id);
      if (index !== -1) {
        MOCK_REQUESTS.splice(index, 1);
      }
      return of(void 0).pipe(delay(500));
    }

    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // ============= Private Methods =============

  private getMockRequests(filter?: RequestFilter): Observable<LandRequest[]> {
    let filtered = [...MOCK_REQUESTS];

    if (filter) {
      if (filter.status) {
        filtered = filtered.filter(r => r.status === filter.status);
      }
      if (filter.requestType) {
        filtered = filtered.filter(r => r.requestType === filter.requestType);
      }
      if (filter.farmerId) {
        filtered = filtered.filter(r => r.farmerId === filter.farmerId);
      }
      if (filter.landId) {
        filtered = filtered.filter(r => r.landId === filter.landId);
      }
      if (filter.dateFrom) {
        filtered = filtered.filter(r => new Date(r.createdAt) >= filter.dateFrom!);
      }
      if (filter.dateTo) {
        filtered = filtered.filter(r => new Date(r.createdAt) <= filter.dateTo!);
      }
    }

    // Populate related data
    filtered.forEach(req => {
      req.land = MOCK_LANDS.find(l => l.id === req.landId);
      req.farmer = MOCK_USERS.find(u => u.id === req.farmerId);
      if (req.reviewedBy) {
        req.reviewer = MOCK_USERS.find(u => u.id === req.reviewedBy);
      }
    });

    return of(filtered).pipe(delay(800));
  }
}