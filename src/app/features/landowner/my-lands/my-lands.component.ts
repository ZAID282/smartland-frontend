import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { Land } from 'src/app/core/models/land.model';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-my-lands',
  templateUrl: './my-lands.component.html',
  styleUrls: ['./my-lands.component.scss']
})
export class MyLandsComponent implements OnInit {
  loading = true;
  lands: Land[] = [];
  filteredLands: Land[] = [];
  
  filterStatus: string = 'all';
  statusOptions = ['all', 'pending', 'approved', 'rejected', 'available', 'reserved'];

  // View mode
  viewMode: 'grid' | 'table' = 'grid';

  constructor(
    private authService: AuthService,
    private landsService: LandsApiService,
    public languageService: LanguageService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadLands();
  }

  loadLands(): void {
    this.loading = true;
    const ownerId = this.authService.currentUserValue?.id || '';

    this.landsService.getLandsByOwnerId(ownerId).subscribe({
      next: (lands) => {
        this.lands = lands;
        this.applyFilter();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading lands:', error);
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    if (this.filterStatus === 'all') {
      this.filteredLands = [...this.lands];
    } else {
      this.filteredLands = this.lands.filter(l => l.status === this.filterStatus);
    }
  }

  addLand(): void {
    this.router.navigate(['/landowner/add-land']);
  }

  editLand(landId: string): void {
    this.router.navigate(['/landowner/edit-land', landId]);
  }

  viewLandDetails(landId: string): void {
    this.router.navigate(['/farmer/land-details', landId]);
  }

  deleteLand(land: Land): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'LAND.DELETE_LAND',
        message: 'LAND.DELETE_CONFIRM',
        confirmText: 'COMMON.DELETE',
        cancelText: 'COMMON.CANCEL',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.landsService.deleteLand(land.id).subscribe({
          next: () => {
            this.snackBar.open(
              this.languageService.instant('LAND.DELETED_SUCCESS'),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 3000 }
            );
            this.loadLands();
          },
          error: (error) => {
            console.error('Error deleting land:', error);
            this.snackBar.open(
              this.languageService.instant('LAND.DELETE_ERROR'),
              this.languageService.instant('COMMON.CLOSE'),
              { duration: 5000 }
            );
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
      'available': 'primary',
      'reserved': 'accent'
    };
    return colors[status] || '';
  }

  getStatusIcon(status: string): string {
    const icons: { [key: string]: string } = {
      'pending': 'schedule',
      'approved': 'check_circle',
      'rejected': 'cancel',
      'available': 'landscape',
      'reserved': 'event_available'
    };
    return icons[status] || 'help';
  }

  getLandCount(status: string): number {
    if (status === 'all') return this.lands.length;
    return this.lands.filter(l => l.status === status).length;
  }

  toggleViewMode(): void {
    this.viewMode = this.viewMode === 'grid' ? 'table' : 'grid';
  }
}