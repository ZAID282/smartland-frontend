import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { User, UserRole } from 'src/app/core/models/user.model';
import { MOCK_USERS } from '../mock-data/users.mock';

@Injectable({
  providedIn: 'root'
})
export class UsersApiService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  /**
   * Get all users
   */
  getUsers(role?: UserRole): Observable<User[]> {
    if (environment.useMockData) {
      let users = [...MOCK_USERS];
      if (role) {
        users = users.filter(u => u.role === role);
      }
      return of(users).pipe(delay(500));
    }

    let params = new HttpParams();
    if (role) {
      params = params.set('role', role);
    }

    return this.http.get<User[]>(this.apiUrl, { params });
  }

  /**
   * Get user by ID
   */
  getUserById(id: string): Observable<User | undefined> {
    if (environment.useMockData) {
      const user = MOCK_USERS.find(u => u.id === id);
      return of(user).pipe(delay(500));
    }

    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  /**
   * Update user
   */
  updateUser(id: string, user: Partial<User>): Observable<User> {
    if (environment.useMockData) {
      const index = MOCK_USERS.findIndex(u => u.id === id);
      if (index !== -1) {
        MOCK_USERS[index] = {
          ...MOCK_USERS[index],
          ...user
        };
        return of(MOCK_USERS[index]).pipe(delay(1000));
      }
      throw new Error('User not found');
    }

    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }

  /**
   * Delete user
   */
  deleteUser(id: string): Observable<void> {
    if (environment.useMockData) {
      const index = MOCK_USERS.findIndex(u => u.id === id);
      if (index !== -1) {
        MOCK_USERS.splice(index, 1);
      }
      return of(void 0).pipe(delay(500));
    }

    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Toggle user active status
   */
  toggleUserStatus(id: string): Observable<User> {
    if (environment.useMockData) {
      const user = MOCK_USERS.find(u => u.id === id);
      if (user) {
        user.isActive = !user.isActive;
        return of(user).pipe(delay(500));
      }
      throw new Error('User not found');
    }

    return this.http.post<User>(`${this.apiUrl}/${id}/toggle-status`, {});
  }

  /**
   * Verify user
   */
  verifyUser(id: string): Observable<User> {
    if (environment.useMockData) {
      const user = MOCK_USERS.find(u => u.id === id);
      if (user) {
        user.isVerified = true;
        return of(user).pipe(delay(500));
      }
      throw new Error('User not found');
    }

    return this.http.post<User>(`${this.apiUrl}/${id}/verify`, {});
  }

  /**
   * Get user statistics
   */
  getUserStats(): Observable<any> {
    if (environment.useMockData) {
      const stats = {
        totalUsers: MOCK_USERS.length,
        farmers: MOCK_USERS.filter(u => u.role === 'farmer').length,
        landowners: MOCK_USERS.filter(u => u.role === 'landowner').length,
        ministry: MOCK_USERS.filter(u => u.role === 'ministry').length,
        admins: MOCK_USERS.filter(u => u.role === 'admin').length,
        verified: MOCK_USERS.filter(u => u.isVerified).length,
        active: MOCK_USERS.filter(u => u.isActive).length
      };
      return of(stats).pipe(delay(500));
    }

    return this.http.get<any>(`${this.apiUrl}/stats`);
  }
}