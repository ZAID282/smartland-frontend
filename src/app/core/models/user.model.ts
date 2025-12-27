export type UserRole = 'farmer' | 'landowner' | 'ministry' | 'admin';

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface UserAddress {
  governorate: string;
  city: string;
  street: string;
}

export interface User {
  id: string;
  email: string;
  name: LocalizedString;
  nationalId: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  isVerified: boolean;
  avatar?: string;
  address?: UserAddress;
  permissions?: string[];
  lastLogin?: Date;
  createdAt: Date;
  updatedAt?: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: LocalizedString;
  nationalId: string;
  phone: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  refreshToken?: string;
  user: User;
  expiresIn: number;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirm {
  token: string;
  newPassword: string;
  confirmPassword: string;
}