import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { Land } from 'src/app/core/models/land.model';
import * as L from 'leaflet';

@Component({
  selector: 'app-land-details',
  templateUrl: './land-details.component.html',
  styleUrls: ['./land-details.component.scss']
})
export class LandDetailsComponent implements OnInit, AfterViewInit, OnDestroy {
  loading = true;
  land: Land | undefined;
  landId: string = '';
  selectedImageIndex = 0;
  map: L.Map | undefined;
  private mapInitialized = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private landsService: LandsApiService,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.landId = this.route.snapshot.params['id'];
    this.loadLandDetails();
  }

  ngAfterViewInit(): void {
      // Map will be initialized after land data is loaded
  }

  ngOnDestroy(): void {
    // Clean up map
    if (this.map) {
      this.map.remove();
      this.map = undefined;
      this.mapInitialized = false;
    }
  }

  loadLandDetails(): void {
    this.loading = true;

    this.landsService.getLandById(this.landId).subscribe({
      next: (land) => {
        this.land = land;
        this.loading = false;

        if (land) {
          // Increment view count
          this.landsService.incrementViewCount(land.id).subscribe();

          // Initialize map after DOM is ready and view is stable
          setTimeout(() => {
            this.initMap();
          }, 100);
        }
      },
      error: (error) => {
        console.error('Error loading land:', error);
        this.loading = false;
      }
    });
  }

  initMap(): void {
    // Check if already initialized
    if (this.mapInitialized) {
      return;
    }

    // Check if land data exists
    if (!this.land || !this.land.location || !this.land.location.coordinates) {
      console.error('Land location data not available');
      return;
    }

    // Check if map element exists
    const mapElement = document.getElementById('map');
    if (!mapElement) {
      console.error('Map element not found in DOM');
      return;
    }

    try {
      const coords = this.land.location.coordinates;
      
      // Validate coordinates
      if (!coords.lat || !coords.lng) {
        console.error('Invalid coordinates');
        return;
      }

      // Remove existing map instance if any
      if (this.map) {
        this.map.remove();
      }

      // Create new map
      this.map = L.map('map', {
        center: [coords.lat, coords.lng],
        zoom: 13,
        scrollWheelZoom: false
      });

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(this.map);

      // Add marker
      const marker = L.marker([coords.lat, coords.lng]).addTo(this.map);
      
      if (this.land.title) {
        marker.bindPopup(this.languageService.getLocalizedValue(this.land.title)).openPopup();
      }

      // Force map to resize after initialization
      setTimeout(() => {
        if (this.map && typeof (this.map as any).invalidateSize === 'function') {
          (this.map as any).invalidateSize();
        }
      }, 200);

      this.mapInitialized = true;
    } catch (error) {
      console.error('Error initializing map:', error);
      this.mapInitialized = false;
    }
  }

  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  requestLand(): void {
    this.router.navigate(['/farmer/request-land', this.landId]);
  }

  goBack(): void {
    this.router.navigate(['/farmer/browse-lands']);
  }

  contactOwner(): void {
    // Implement contact functionality
    console.log('Contact owner');
  }

  shareLand(): void {
    // Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: this.languageService.getLocalizedValue(this.land?.title),
        text: this.languageService.getLocalizedValue(this.land?.description),
        url: window.location.href
      });
    }
  }
}