import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { Land } from 'src/app/core/models/land.model';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-pending-lands',
  templateUrl: './pending-lands.component.html',
  styleUrls: ['./pending-lands.component.scss']
})
export class PendingLandsComponent implements OnInit {
  loading = true;
  pendingLands: Land[] = [];
  displayedColumns: string[] = ['image', 'title', 'owner', 'location', 'area', 'price', 'date', 'actions'];

  constructor(
    private authService: AuthService,
    private landsService: LandsApiService,
    public languageService: LanguageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadPendingLands();
  }

  loadPendingLands(): void {
    this.loading = true;

    this.landsService.getLands({ status: 'pending' }).subscribe({
      next: (lands) => {
        this.pendingLands = lands;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading pending lands:', error);
        this.loading = false;
      }
    });
  }

  approveLand(land: Land): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'MINISTRY.APPROVE_LAND',
        message: 'MINISTRY.APPROVE_LAND_CONFIRM',
        confirmText: 'MINISTRY.APPROVE',
        confirmColor: 'primary'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const approvedBy = this.authService.currentUserValue?.id || '';
        
        this.landsService.approveLand(land.id, approvedBy).subscribe({
          next: () => {
            this.snackBar.open(
              this.languageService.instant('MINISTRY.LAND_APPROVED'),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 3000 }
            );
            this.loadPendingLands();
          },
          error: (error) => console.error('Error approving land:', error)
        });
      }
    });
  }

  rejectLand(land: Land): void {
    const reason = prompt(this.languageService.instant('MINISTRY.REJECTION_REASON'));
    
    if (reason) {
      this.landsService.rejectLand(land.id, reason).subscribe({
        next: () => {
          this.snackBar.open(
            this.languageService.instant('MINISTRY.LAND_REJECTED'),
            this.languageService.instant('COMMON.CLOSE'),
            { duration: 3000 }
          );
          this.loadPendingLands();
        },
        error: (error) => console.error('Error rejecting land:', error)
      });
    }
  }

  viewDetails(land: Land): void {
    // Open details dialog or navigate to details page
    console.log('View land details:', land);
  }
}