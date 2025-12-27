import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { RequestsApiService } from 'src/app/data/services/requests-api.service';
import { LandRequest } from 'src/app/core/models/request.model';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-incoming-requests',
  templateUrl: './incoming-requests.component.html',
  styleUrls: ['./incoming-requests.component.scss']
})
export class IncomingRequestsComponent implements OnInit {
  loading = true;
  requests: LandRequest[] = [];
  filteredRequests: LandRequest[] = [];
  
  filterStatus: string = 'all';
  statusOptions = ['all', 'pending', 'approved', 'rejected', 'under_review'];
  
  displayedColumns: string[] = ['farmer', 'land', 'type', 'price', 'duration', 'date', 'status', 'actions'];

  constructor(
    private authService: AuthService,
    private landsService: LandsApiService,
    private requestsService: RequestsApiService,
    public languageService: LanguageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.loading = true;
    const ownerId = this.authService.currentUserValue?.id || '';

    // Load owner's lands first, then get requests for those lands
    this.landsService.getLandsByOwnerId(ownerId).subscribe({
      next: (lands) => {
        const landIds = lands.map(l => l.id);
        
        // Get all requests
        this.requestsService.getRequests().subscribe({
          next: (allRequests) => {
            // Filter requests for owner's lands
            this.requests = allRequests.filter(r => landIds.includes(r.landId));
            this.applyFilter();
            this.loading = false;
          },
          error: (error) => {
            console.error('Error loading requests:', error);
            this.loading = false;
          }
        });
      },
      error: (error) => {
        console.error('Error loading lands:', error);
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

  viewRequestDetails(request: LandRequest): void {
    // Open dialog with request details
    const dialogRef = this.dialog.open(RequestDetailsDialogComponent, {
      width: '800px',
      data: request
    });
  }

  approveRequest(request: LandRequest): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'REQUEST.APPROVE_REQUEST',
        message: 'REQUEST.APPROVE_CONFIRM',
        confirmText: 'REQUEST.APPROVE',
        cancelText: 'COMMON.CANCEL',
        confirmColor: 'primary'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const reviewerId = this.authService.currentUserValue?.id || '';
        
        this.requestsService.approveRequest(request.id, reviewerId).subscribe({
          next: () => {
            this.snackBar.open(
              this.languageService.instant('REQUEST.APPROVED_SUCCESS'),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 3000 }
            );
            this.loadRequests();
          },
          error: (error) => {
            console.error('Error approving request:', error);
          }
        });
      }
    });
  }

  rejectRequest(request: LandRequest): void {
    // Open dialog to get rejection reason
    const reason = prompt(this.languageService.instant('REQUEST.REJECTION_REASON'));
    
    if (reason) {
      const reviewerId = this.authService.currentUserValue?.id || '';
      
      this.requestsService.rejectRequest(request.id, reviewerId, reason).subscribe({
        next: () => {
          this.snackBar.open(
            this.languageService.instant('REQUEST.REJECTED_SUCCESS'),
            this.languageService.instant('COMMON.CLOSE'),
            { duration: 3000 }
          );
          this.loadRequests();
        },
        error: (error) => {
          console.error('Error rejecting request:', error);
        }
      });
    }
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'pending': 'warn',
      'approved': 'primary',
      'rejected': 'warn',
      'under_review': 'accent'
    };
    return colors[status] || '';
  }

  getStatusIcon(status: string): string {
    const icons: { [key: string]: string } = {
      'pending': 'schedule',
      'approved': 'check_circle',
      'rejected': 'cancel',
      'under_review': 'update'
    };
    return icons[status] || 'help';
  }

  getRequestCount(status: string): number {
    if (status === 'all') return this.requests.length;
    return this.requests.filter(r => r.status === status).length;
  }
}

// Request Details Dialog Component
@Component({
  selector: 'app-request-details-dialog',
  templateUrl: './request-details-dialog.component.html',
  styleUrls: ['./request-details-dialog.component.scss']
})
export class RequestDetailsDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: LandRequest) {}
}