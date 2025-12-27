import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { Land, LandFilter } from 'src/app/core/models/land.model';
import { JORDAN_GOVERNORATES } from 'src/app/data/mock-data/regions.mock';

@Component({
  selector: 'app-browse-lands',
  templateUrl: './browse-lands.component.html',
  styleUrls: ['./browse-lands.component.scss']
})
export class BrowseLandsComponent implements OnInit {
  loading = true;
  lands: Land[] = [];
  filteredLands: Land[] = [];
  filterForm: FormGroup;
  governorates = JORDAN_GOVERNORATES;
  selectedGovernorate: string = '';
  
  priceTypes = ['sale', 'rent', 'investment'];
  landTypes = ['agricultural', 'residential', 'commercial', 'mixed', 'government'];

  // Pagination
  pageSize = 9;
  pageIndex = 0;

  constructor(
    private fb: FormBuilder,
    private landsService: LandsApiService,
    public languageService: LanguageService,
    private router: Router
  ) {
    this.filterForm = this.fb.group({
      searchTerm: [''],
      governorate: [''],
      city: [''],
      minArea: [''],
      maxArea: [''],
      minPrice: [''],
      maxPrice: [''],
      priceType: [''],
      landType: [''],
      waterSource: [false],
      electricity: [false],
      roadAccess: [false]
    });
  }

  ngOnInit(): void {
    this.loadLands();

    // Watch governorate changes to update cities
    this.filterForm.get('governorate')?.valueChanges.subscribe(value => {
      this.selectedGovernorate = value;
      this.filterForm.patchValue({ city: '' });
    });
  }

  loadLands(): void {
    this.loading = true;
    const filter: LandFilter = {
      status: 'approved',
      ...this.filterForm.value
    };

    this.landsService.getLands(filter).subscribe({
      next: (lands) => {
        this.lands = lands;
        this.filteredLands = lands;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading lands:', error);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.loadLands();
    this.pageIndex = 0;
  }

  resetFilters(): void {
    this.filterForm.reset({
      waterSource: false,
      electricity: false,
      roadAccess: false
    });
    this.loadLands();
  }

  viewLand(landId: string): void {
    this.router.navigate(['/farmer/land-details', landId]);
  }

  requestLand(landId: string, event: Event): void {
    event.stopPropagation();
    this.router.navigate(['/farmer/request-land', landId]);
  }

  getCities() {
    if (!this.selectedGovernorate) return [];
    const gov = this.governorates.find(g => g.id === this.selectedGovernorate);
    return gov?.cities || [];
  }

  getPaginatedLands(): Land[] {
    const startIndex = this.pageIndex * this.pageSize;
    return this.filteredLands.slice(startIndex, startIndex + this.pageSize);
  }

  onPageChange(event: any): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
  }
}