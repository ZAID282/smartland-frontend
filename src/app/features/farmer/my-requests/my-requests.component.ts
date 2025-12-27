import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { RequestsApiService } from 'src/app/data/services/requests-api.service';
import { LandRequest } from 'src/app/core/models/request.model';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-my-requests',
  templateUrl: './my-requests.component.html',
  styleUrls: ['./my-requests.component.scss']
})
export class MyRequestsComponent implements OnInit {
  loading = true;
  requests: LandRequest[] = [];
  filteredRequests: LandRequest[] = [];
  
  displayedColumns: string[] = ['land', 'type', 'price', 'date', 'status', 'actions'];
  
  filterStatus: string = 'all';
  statusOptions = ['all', 'pending', 'approved', 'rejected', 'under_review', 'cancelled'];

  constructor(
    private authService: AuthService,
    private requestsService: RequestsApiService,
    public languageService: LanguageService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.loading = true;
    const farmerId = this.authService.currentUserValue?.id || '';

    this.requestsService.getRequestsByFarmerId(farmerId).subscribe({
      next: (requests) => {
        this.requests = requests;
        this.applyFilter();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading requests:', error);
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    if (this.filterStatus === 'all') {
      this.filteredRequests = [...this.requests];
    } else {
      this.filteredRequests = this.requests.filter(r => r.status === this.filterStatus);
    }
  }

  viewRequest(request: LandRequest): void {
    // Navigate to request details or open dialog
    console.log('View request:', request);
  }

  viewLand(landId: string): void {
    this.router.navigate(['/farmer/land-details', landId]);
  }

  cancelRequest(request: LandRequest): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'REQUEST.CANCEL_REQUEST',
        message: 'REQUEST.CANCEL_CONFIRM',
        confirmText: 'REQUEST.CANCEL',
        cancelText: 'COMMON.CANCEL',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.requestsService.cancelRequest(request.id).subscribe({
          next: () => {
            this.snackBar.open(
              this.languageService.instant('REQUEST.CANCELLED_SUCCESS'),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 3000 }
            );
            this.loadRequests();
          },
          error: (error) => {
            console.error('Error cancelling request:', error);
          }
        });
      }
    });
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

  getStatusIcon(status: string): string {
    const icons: { [key: string]: string } = {
      'pending': 'schedule',
      'approved': 'check_circle',
      'rejected': 'cancel',
      'under_review': 'update',
      'cancelled': 'block'
    };
    return icons[status] || 'help';
  }

  getRequestCount(status: string): number {
    if (status === 'all') return this.requests.length;
    return this.requests.filter(r => r.status === status).length;
  }
}