import { RoleCode, UserProfile } from './user.model';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginPayload {
  accessToken: string;
  expiresIn: number;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber?: string;
  organizationId?: number;
  roles: RoleCode[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export type ProfileResponse = UserProfile;
