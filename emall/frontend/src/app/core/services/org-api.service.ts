import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/auth.model';
import { Organization } from '../models/organization.model';

export interface OrganizationCreateRequest {
  name: string;
  code: string;
  description?: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  address?: {
    line1: string;
    line2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
  };
}

@Injectable({ providedIn: 'root' })
export class OrgApiService {
  private readonly http = inject(HttpClient);

  getOrganizations(): Observable<ApiResponse<Organization[]>> {
    return this.http.get<ApiResponse<Organization[]>>(`${environment.apiUrl}/api/orgs`);
  }

  createOrganization(request: OrganizationCreateRequest): Observable<ApiResponse<Organization>> {
    return this.http.post<ApiResponse<Organization>>(`${environment.apiUrl}/api/orgs`, request);
  }

  updateOrganization(id: number, request: OrganizationCreateRequest): Observable<ApiResponse<Organization>> {
    return this.http.put<ApiResponse<Organization>>(`${environment.apiUrl}/api/orgs/${id}`, request);
  }
}
