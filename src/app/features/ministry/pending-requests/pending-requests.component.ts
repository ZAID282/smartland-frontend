import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { RequestsApiService } from 'src/app/data/services/requests-api.service';
import { LandRequest } from 'src/app/core/models/request.model';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-pending-requests',
  templateUrl: './pending-requests.component.html',
  styleUrls: ['./pending-requests.component.scss']
})
export class PendingRequestsComponent implements OnInit {
  loading = true;
  pendingRequests: LandRequest[] = [];
  displayedColumns: string[] = ['farmer', 'land', 'type', 'price', 'duration', 'date', 'actions'];

  constructor(
    private authService: AuthService,
    private requestsService: RequestsApiService,
    public languageService: LanguageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadPendingRequests();
  }

  loadPendingRequests(): void {
    this.loading = true;

    this.requestsService.getRequests({ status: 'pending' }).subscribe({
      next: (requests) => {
        this.pendingRequests = requests;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading pending requests:', error);
        this.loading = false;
      }
    });
  }

  approveRequest(request: LandRequest): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'MINISTRY.APPROVE_REQUEST',
        message: 'MINISTRY.APPROVE_REQUEST_CONFIRM',
        confirmText: 'MINISTRY.APPROVE',
        confirmColor: 'primary'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const reviewerId = this.authService.currentUserValue?.id || '';
        
        this.requestsService.approveRequest(request.id, reviewerId).subscribe({
          next: () => {
            this.snackBar.open(
              this.languageService.instant('MINISTRY.REQUEST_APPROVED'),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 3000 }
            );
            this.loadPendingRequests();
          },
          error: (error) => console.error('Error approving request:', error)
        });
      }
    });
  }

  rejectRequest(request: LandRequest): void {
    const reason = prompt(this.languageService.instant('MINISTRY.REJECTION_REASON'));
    
    if (reason) {
      const reviewerId = this.authService.currentUserValue?.id || '';
      
      this.requestsService.rejectRequest(request.id, reviewerId, reason).subscribe({
        next: () => {
          this.snackBar.open(
            this.languageService.instant('MINISTRY.REQUEST_REJECTED'),
            this.languageService.instant('COMMON.CLOSE'),
            { duration: 3000 }
          );
          this.loadPendingRequests();
        },
        error: (error) => console.error('Error rejecting request:', error)
      });
    }
  }
}