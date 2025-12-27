import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { RequestsApiService } from 'src/app/data/services/requests-api.service';
import { Land } from 'src/app/core/models/land.model';

@Component({
  selector: 'app-request-land',
  templateUrl: './request-land.component.html',
  styleUrls: ['./request-land.component.scss']
})
export class RequestLandComponent implements OnInit {
  loading = true;
  submitting = false;
  land: Land | undefined;
  landId: string = '';
  requestForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private landsService: LandsApiService,
    private requestsService: RequestsApiService,
    public languageService: LanguageService,
    private snackBar: MatSnackBar
  ) {
    this.requestForm = this.fb.group({
      nationalId: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      requestType: ['', Validators.required],
      duration: ['', [Validators.required, Validators.min(1)]],
      proposedPrice: ['', [Validators.required, Validators.min(0)]],
      businessPlanAr: ['', [Validators.required, Validators.minLength(50)]],
      businessPlanEn: ['', [Validators.required, Validators.minLength(50)]],
      experience: ['', Validators.required],
      previousProjects: ['']
    });
  }

  ngOnInit(): void {
    this.landId = this.route.snapshot.params['landId'];
    this.loadLandDetails();

    // Pre-fill national ID if available
    const currentUser = this.authService.currentUserValue;
    if (currentUser?.nationalId) {
      this.requestForm.patchValue({ nationalId: currentUser.nationalId });
    }
  }

  loadLandDetails(): void {
    this.loading = true;

    this.landsService.getLandById(this.landId).subscribe({
      next: (land) => {
        this.land = land;
        this.loading = false;

        if (land) {
          // Pre-fill request type and price
          this.requestForm.patchValue({
            requestType: land.priceType,
            proposedPrice: land.price
          });
        }
      },
      error: (error) => {
        console.error('Error loading land:', error);
        this.loading = false;
        this.router.navigate(['/farmer/browse-lands']);
      }
    });
  }

  onSubmit(): void {
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const formValue = this.requestForm.value;
    const currentUser = this.authService.currentUserValue;

    const request = {
      landId: this.landId,
      farmerId: currentUser?.id,
      nationalId: formValue.nationalId,
      requestType: formValue.requestType,
      duration: formValue.duration,
      proposedPrice: formValue.proposedPrice,
      businessPlan: {
        ar: formValue.businessPlanAr,
        en: formValue.businessPlanEn
      },
      experience: formValue.experience,
      previousProjects: formValue.previousProjects
    };

    this.requestsService.createRequest(request).subscribe({
      next: () => {
        this.snackBar.open(
          this.languageService.instant('REQUEST.SUBMITTED_SUCCESS'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 5000 }
        );
        this.router.navigate(['/farmer/my-requests']);
      },
      error: (error) => {
        console.error('Error submitting request:', error);
        this.submitting = false;
        this.snackBar.open(
          this.languageService.instant('REQUEST.SUBMIT_ERROR'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 5000 }
        );
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/farmer/land-details', this.landId]);
  }
}