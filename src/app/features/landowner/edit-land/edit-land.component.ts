import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { Land } from 'src/app/core/models/land.model';
import { JORDAN_GOVERNORATES } from 'src/app/data/mock-data/regions.mock';

@Component({
  selector: 'app-edit-land',
  templateUrl: './edit-land.component.html',
  styleUrls: ['./edit-land.component.scss']
})
export class EditLandComponent implements OnInit {
  landForm: FormGroup;
  loading = true;
  submitting = false;
  land: Land | undefined;
  landId: string = '';
  
  governorates = JORDAN_GOVERNORATES;
  selectedGovernorate: string = '';
  
  priceTypes = ['sale', 'rent', 'investment'];
  landTypes = ['agricultural', 'residential', 'commercial', 'mixed'];

  uploadedImages: string[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private landsService: LandsApiService,
    public languageService: LanguageService,
    private snackBar: MatSnackBar
  ) {
    this.landForm = this.fb.group({
      titleAr: ['', [Validators.required, Validators.minLength(10)]],
      titleEn: ['', [Validators.required, Validators.minLength(10)]],
      descriptionAr: ['', [Validators.required, Validators.minLength(50)]],
      descriptionEn: ['', [Validators.required, Validators.minLength(50)]],
      governorate: ['', Validators.required],
      city: ['', Validators.required],
      addressAr: ['', Validators.required],
      addressEn: ['', Validators.required],
      latitude: ['', [Validators.required, Validators.min(-90), Validators.max(90)]],
      longitude: ['', [Validators.required, Validators.min(-180), Validators.max(180)]],
      area: ['', [Validators.required, Validators.min(0.1)]],
      price: ['', [Validators.required, Validators.min(0)]],
      priceType: ['', Validators.required],
      landType: ['', Validators.required],
      waterSource: [false],
      electricity: [false],
      roadAccess: [false],
      irrigation: [false],
      soilType: ['']
    });
  }

  ngOnInit(): void {
    this.landId = this.route.snapshot.params['id'];
    this.loadLandData();

    // Watch governorate changes
    this.landForm.get('governorate')?.valueChanges.subscribe(value => {
      this.selectedGovernorate = value;
    });
  }

  loadLandData(): void {
    this.loading = true;

    this.landsService.getLandById(this.landId).subscribe({
      next: (land) => {
        if (land) {
          this.land = land;
          this.uploadedImages = [...land.images];
          this.populateForm(land);
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading land:', error);
        this.loading = false;
        this.router.navigate(['/landowner/my-lands']);
      }
    });
  }

  populateForm(land: Land): void {
    this.selectedGovernorate = land.location.governorate;
    
    this.landForm.patchValue({
      titleAr: land.title.ar,
      titleEn: land.title.en,
      descriptionAr: land.description.ar,
      descriptionEn: land.description.en,
      governorate: land.location.governorate,
      city: land.location.city,
      addressAr: land.location.address.ar,
      addressEn: land.location.address.en,
      latitude: land.location.coordinates.lat,
      longitude: land.location.coordinates.lng,
      area: land.area,
      price: land.price,
      priceType: land.priceType,
      landType: land.landType,
      waterSource: land.waterSource,
      electricity: land.electricity,
      roadAccess: land.roadAccess,
      irrigation: land.irrigation,
      soilType: land.soilType
    });
  }

  getCities() {
    if (!this.selectedGovernorate) return [];
    const gov = this.governorates.find((g: any) => g.id === this.selectedGovernorate);
    return gov?.cities || [];
  }

  onFileSelected(event: any): void {
    const files = event.target.files;
    if (files) {
      for (let file of files) {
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

    const updatedLand = {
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
      images: this.uploadedImages
    };

    this.landsService.updateLand(this.landId, updatedLand).subscribe({
      next: () => {
        this.snackBar.open(
          this.languageService.instant('LAND.UPDATED_SUCCESS'),
          this.languageService.instant('COMMON.CLOSE'),
          { duration: 3000 }
        );
        this.router.navigate(['/landowner/my-lands']);
      },
      error: (error) => {
        console.error('Error updating land:', error);
        this.submitting = false;
        this.snackBar.open(
          this.languageService.instant('LAND.UPDATE_ERROR'),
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