import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BusinessSpace, SpaceType, CreateSpaceRequest, UpdateSpaceRequest } from '../models/space.model';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SpaceApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/spaces`;

  // Space Types
  getSpaceTypes(): Observable<ApiResponse<SpaceType[]>> {
    return this.http.get<ApiResponse<SpaceType[]>>(`${this.baseUrl}/types`);
  }

  getSpaceTypeById(id: number): Observable<ApiResponse<SpaceType>> {
    return this.http.get<ApiResponse<SpaceType>>(`${this.baseUrl}/types/${id}`);
  }

  // Business Spaces
  getSpaces(page: number = 0, size: number = 10): Observable<PagedResponse<BusinessSpace>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<PagedResponse<BusinessSpace>>(this.baseUrl, { params });
  }

  getAllSpaces(): Observable<ApiResponse<BusinessSpace[]>> {
    return this.http.get<ApiResponse<BusinessSpace[]>>(`${this.baseUrl}/all`);
  }

  getSpaceById(id: number): Observable<ApiResponse<BusinessSpace>> {
    return this.http.get<ApiResponse<BusinessSpace>>(`${this.baseUrl}/${id}`);
  }

  createSpace(request: CreateSpaceRequest): Observable<ApiResponse<BusinessSpace>> {
    return this.http.post<ApiResponse<BusinessSpace>>(this.baseUrl, request);
  }

  updateSpace(id: number, request: UpdateSpaceRequest): Observable<ApiResponse<BusinessSpace>> {
    return this.http.put<ApiResponse<BusinessSpace>>(`${this.baseUrl}/${id}`, request);
  }

  deleteSpace(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/${id}`);
  }
}
