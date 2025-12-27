import { User } from './user.model';
import { Land } from './land.model';

export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'under_review' | 'cancelled';
export type RequestType = 'rent' | 'investment';

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface LandRequest {
  id: string;
  landId: string;
  farmerId: string;
  nationalId: string;
  requestType: RequestType;
  duration: number; // in months
  proposedPrice: number;
  businessPlan: LocalizedString;
  experience: string;
  previousProjects?: string;
  status: RequestStatus;
  
  // Populated data (from API joins)
  land?: Land;
  farmer?: User;
  reviewer?: User;
  
  // Review
  reviewedBy?: string;
  reviewedAt?: Date;
  notes?: string;
  rejectionReason?: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt?: Date;
}

export interface RequestFilter {
  status?: RequestStatus;
  requestType?: RequestType;
  farmerId?: string;
  landId?: string;
  reviewedBy?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

export interface RequestCreateRequest {
  landId: string;
  farmerId: string;
  nationalId: string;
  requestType: RequestType;
  duration: number;
  proposedPrice: number;
  businessPlan: LocalizedString;
  experience: string;
  previousProjects?: string;
}

export interface RequestUpdateRequest {
  status?: RequestStatus;
  notes?: string;
  rejectionReason?: string;
}

export interface RequestApprovalRequest {
  reviewedBy: string;
  notes?: string;
}

export interface RequestRejectionRequest {
  reviewedBy: string;
  reason: string;
}