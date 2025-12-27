import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { JORDAN_GOVERNORATES } from 'src/app/data/mock-data/regions.mock';

@Component({
  selector: 'app-add-land',
  templateUrl: './add-land.component.html',
  styleUrls: ['./add-land.component.scss']
})
export class AddLandComponent implements OnInit {
  landForm: FormGroup;
  submitting = false;
  currentStep = 0;
  
  governorates = JORDAN_GOVERNORATES;
  selectedGovernorate: string = '';
  
  priceTypes = ['sale', 'rent', 'investment'];
  landTypes = ['agricultural', 'residential', 'commercial', 'mixed'];

  // For image upload simulation
  uploadedImages: string[] = [];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private landsService: LandsApiService,
    public languageService: LanguageService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.landForm = this.fb.group({
      // Step 1: Basic Info
      titleAr: ['', [Validators.required, Validators.minLength(10)]],
      titleEn: ['', [Validators.required, Validators.minLength(10)]],
      descriptionAr: ['', [Validators.required, Validators.minLength(50)]],
      descriptionEn: ['', [Validators.required, Validators.minLength(50)]],
      
      // Step 2: Location
      governorate: ['', Validators.required],
      city: ['', Validators.required],
      addressAr: ['', Validators.required],
      addressEn: ['', Validators.required],
      latitude: ['', [Validators.required, Validators.min(-90), Validators.max(90)]],
      longitude: ['', [Validators.required, Validators.min(-180), Validators.max(180)]],
      
      // Step 3: Details
      area: ['', [Validators.required, Validators.min(0.1)]],
      price: ['', [Validators.required, Validators.min(0)]],
      priceType: ['', Validators.required],
      landType: ['', Validators.required],
      
      // Step 4: Features
      waterSource: [false],
      electricity: [false],
      roadAccess: [false],
      irrigation: [false],
      soilType: ['']
    });
  }

  ngOnInit(): void {
    // Watch governorate changes
    this.landForm.get('governorate')?.valueChanges.subscribe(value => {
      this.selectedGovernorate = value;
      this.landForm.patchValue({ city: '' });
    });
  }

  getCities() {
    if (!this.selectedGovernorate) return [];
    const gov = this.governorates.find((g: any) => g.id === this.selectedGovernorate);
    return gov?.cities || [];
  }

  onStepChange(event: any): void {
    this.currentStep = event.selectedIndex;
  }

  nextStep(): void {
    if (this.isStepValid(this.currentStep)) {
      this.currentStep++;
    } else {
      this.markStepAsTouched(this.currentStep);
    }
  }

  previousStep(): void {
    this.currentStep--;
  }

  isStepValid(step: number): boolean {
    const stepControls = this.getStepControls(step);
    return stepControls.every(control => {
      const formControl = this.landForm.get(control);
      return formControl?.valid;
    });
  }

  markStepAsTouched(step: number): void {
    const stepControls = this.getStepControls(step);
    stepControls.forEach(control => {
      this.landForm.get(control)?.markAsTouched();
    });
  }

  getStepControls(step: number): string[] {
    const controls: { [key: number]: string[] } = {
      0: ['titleAr', 'titleEn', 'descriptionAr', 'descriptionEn'],
      1: ['governorate', 'city', 'addressAr', 'addressEn', 'latitude', 'longitude'],
      2: ['area', 'price', 'priceType', 'landType'],
      3: [] // Features are optional
    };
    return controls[step] || [];
  }

  // Simulated image upload
  onFileSelected(event: any): void {
    const files = event.target.files;
    if (files) {
      for (let file of files) {
        // In real app, upload to server and get URL
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.uploadedImages.push(e.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  }

  removeImage(index: number): void {
    this.uploadedImages.splice(index, 1);
  }

  onSubmit(): void {
    if (this.landForm.invalid) {
      Object.keys(this.landForm.controls).forEach(key => {
        this.landForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.submitting = true;

    const formValue = this.landForm.value;
    const currentUser = this.authService.currentUserValue;

    const land = {
      ownerId: currentUser?.id,
      ownerName: this.languageService.getLocalizedValue(currentUser?.name),
      title: {
        ar: formValue.titleAr,
        en: formValue.titleEn
      },
      description: {
        ar: formValue.descriptionAr,
        en: formValue.descriptionEn
      },
      location: {
        governorate: formValue.governorate,
        city: formValue.city,
        coordinates: {
          lat: formValue.latitude,
          lng: formValue.longitude
        },
        address: {
          ar: formValue.addressAr,
          en: formValue.addressEn
        }
      },
      area: formValue.area,
      price: formValue.price,
      priceType: formValue.priceType,
      landType: formValue.landType,
      waterSource: formValue.waterSource,
      electricity: formValue.electricity,
      roadAccess: formValue.roadAccess,
      irrigation: formValue.irrigation,
      soilType: formValue.soilType,
      images: this.uploadedImages.length > 0 ? this.uploadedImages : ['assets/images/placeholder-land.jpg'],
      features: [],
      documents: []
    };

    this.landsService.createLand(land).subscribe({
      next: () => {
        this.snackBar.open(
          this.languageService.instant('LAND.ADDED_SUCCESS'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 5000 }
        );
        this.router.navigate(['/landowner/my-lands']);
      },
      error: (error) => {
        console.error('Error adding land:', error);
        this.submitting = false;
        this.snackBar.open(
          this.languageService.instant('LAND.ADD_ERROR'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 5000 }
        );
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/landowner/my-lands']);
  }
}