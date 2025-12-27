import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, map, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { User, AuthResponse, LoginRequest, RegisterRequest, UserRole } from '../models/user.model';
import { MOCK_USERS } from 'src/app/data/mock-data/users.mock';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;
  private tokenExpirationTimer: any;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    const storedUser = localStorage.getItem(environment.userKey);
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }

  public get userRole(): UserRole | null {
    return this.currentUserValue?.role || null;
  }

  /**
   * تسجيل الدخول
   */
  login(request: LoginRequest): Observable<AuthResponse> {
    if (environment.useMockData) {
      return this.mockLogin(request).pipe(
        tap(response => this.handleAuthResponse(response, request.rememberMe))
      );
    }
    
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, request)
      .pipe(
        tap(response => this.handleAuthResponse(response, request.rememberMe))
      );
  }

  /**
   * تسجيل مستخدم جديد
   */
  register(request: RegisterRequest): Observable<AuthResponse> {
    if (environment.useMockData) {
      return this.mockRegister(request);
    }

    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, request)
      .pipe(
        tap(response => this.handleAuthResponse(response))
      );
  }

  /**
   * تسجيل الخروج
   */
  logout(): void {
    // Clear tokens
    localStorage.removeItem(environment.tokenKey);
    localStorage.removeItem(environment.userKey);
    
    // Clear user subject
    this.currentUserSubject.next(null);
    
    // Clear timer
    if (this.tokenExpirationTimer) {
      clearTimeout(this.tokenExpirationTimer);
    }
    
    // Navigate to login
    this.router.navigate(['/auth/login']);
  }

  /**
   * التحقق من الرقم الوطني
   */
  verifyNationalId(nationalId: string): Observable<boolean> {
    if (environment.useMockData) {
      // محاكاة التحقق من الرقم الوطني
      return of(nationalId.length === 10).pipe(delay(1000));
    }

    return this.http.post<{ valid: boolean }>(
      `${environment.apiUrl}/auth/verify-national-id`,
      { nationalId }
    ).pipe(map(response => response.valid));
  }

  /**
   * تحديث بيانات المستخدم الحالي
   */
  updateCurrentUser(user: User): void {
    localStorage.setItem(environment.userKey, JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  /**
   * التحقق من صلاحية المستخدم
   */
  hasRole(roles: UserRole[]): boolean {
    const currentRole = this.userRole;
    return currentRole ? roles.includes(currentRole) : false;
  }

  /**
   * استعادة كلمة المرور
   */
  forgotPassword(email: string): Observable<{ message: string }> {
    if (environment.useMockData) {
      return of({ message: 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني' })
        .pipe(delay(1000));
    }

    return this.http.post<{ message: string }>(
      `${environment.apiUrl}/auth/forgot-password`,
      { email }
    );
  }

  /**
   * إعادة تعيين كلمة المرور
   */
  resetPassword(token: string, newPassword: string): Observable<{ message: string }> {
    if (environment.useMockData) {
      return of({ message: 'تم تغيير كلمة المرور بنجاح' }).pipe(delay(1000));
    }

    return this.http.post<{ message: string }>(
      `${environment.apiUrl}/auth/reset-password`,
      { token, newPassword }
    );
  }

  // ============= Private Methods =============

  private handleAuthResponse(response: AuthResponse, rememberMe: boolean = false): void {
    // Store token
    localStorage.setItem(environment.tokenKey, response.token);
    
    // Store user
    localStorage.setItem(environment.userKey, JSON.stringify(response.user));
    
    // Update subject
    this.currentUserSubject.next(response.user);
    
    // Set auto logout timer
    if (response.expiresIn) {
      this.setTokenExpirationTimer(response.expiresIn);
    }
  }

  private setTokenExpirationTimer(expiresIn: number): void {
    this.tokenExpirationTimer = setTimeout(() => {
      this.logout();
    }, expiresIn * 1000);
  }

  private mockLogin(request: LoginRequest): Observable<AuthResponse> {
    const user = MOCK_USERS.find(u => u.email === request.email);
    
    if (!user) {
      return throwError(() => new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة'))
        .pipe(delay(1000));
    }

    const response: AuthResponse = {
      token: 'mock-jwt-token-' + Math.random().toString(36).substr(2),
      user: user,
      expiresIn: 86400 // 24 hours
    };

    return of(response).pipe(delay(1000));
  }

  private mockRegister(request: RegisterRequest): Observable<AuthResponse> {
    // Check if email already exists
    const existingUser = MOCK_USERS.find(u => u.email === request.email);
    
    if (existingUser) {
      return throwError(() => new Error('البريد الإلكتروني مستخدم مسبقاً'))
        .pipe(delay(1000));
    }

    const newUser: User = {
      id: 'user-' + Date.now(),
      email: request.email,
      name: request.name,
      nationalId: request.nationalId,
      phone: request.phone,
      role: request.role,
      isVerified: false,
      isActive: true,
      createdAt: new Date()
    };

    const response: AuthResponse = {
      token: 'mock-jwt-token-' + Math.random().toString(36).substr(2),
      user: newUser,
      expiresIn: 86400
    };

    return of(response).pipe(delay(1000));
  }
}