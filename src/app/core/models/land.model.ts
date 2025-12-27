export type LandStatus = 'pending' | 'approved' | 'rejected' | 'available' | 'reserved';
export type LandPriceType = 'sale' | 'rent' | 'investment';
export type LandType = 'agricultural' | 'residential' | 'commercial' | 'mixed' | 'government';

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface Location {
  governorate: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  address: LocalizedString;
}

export interface LandDocument {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: Date;
}

export interface Land {
  id: string;
  ownerId: string;
  ownerName: string;
  title: LocalizedString;
  description: LocalizedString;
  location: Location;
  area: number; // in Donum
  price: number;
  priceType: LandPriceType;
  landType: LandType;
  status: LandStatus;
  
  // Features
  waterSource: boolean;
  electricity: boolean;
  roadAccess: boolean;
  irrigation?: boolean;
  soilType?: string;
  
  // Media
  images: string[];
  documents?: LandDocument[];
  
  // Additional
  features?: string[];
  featured?: boolean;
  viewCount?: number;
  
  // Approval
  approvedBy?: string;
  approvedAt?: Date;
  rejectionReason?: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt?: Date;
}

export interface LandFilter {
  searchTerm?: string;
  governorate?: string;
  city?: string;
  minArea?: number;
  maxArea?: number;
  minPrice?: number;
  maxPrice?: number;
  priceType?: LandPriceType;
  landType?: LandType;
  waterSource?: boolean;
  electricity?: boolean;
  roadAccess?: boolean;
  status?: LandStatus;
  ownerId?: string;
  featured?: boolean;
}

export interface LandCreateRequest {
  title: LocalizedString;
  description: LocalizedString;
  location: Location;
  area: number;
  price: number;
  priceType: LandPriceType;
  landType: LandType;
  waterSource: boolean;
  electricity: boolean;
  roadAccess: boolean;
  irrigation?: boolean;
  soilType?: string;
  images: string[];
  features?: string[];
}

export interface LandUpdateRequest extends Partial<LandCreateRequest> {
  status?: LandStatus;
}