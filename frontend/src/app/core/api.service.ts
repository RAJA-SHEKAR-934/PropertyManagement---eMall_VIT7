import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // Auth
  login(payload: { email: string; password: string }): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.baseUrl}/auth/login`, payload);
  }

  // Spaces
  getSpaces(): Observable<any[]> { return this.http.get<any[]>(`${this.baseUrl}/spaces`); }
  getAvailability(spaceId: string, from: string, to: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/spaces/${spaceId}/availability`, { params: { from, to } });
  }
  createBooking(payload: any): Observable<any> { return this.http.post(`${this.baseUrl}/bookings`, payload); }

  // Reports
  getUtilization(params: { from: string; to: string }): Observable<any> {
    return this.http.get(`${this.baseUrl}/reports/utilization`, { params });
  }
  getRevenue(params: { from: string; to: string }): Observable<any> {
    return this.http.get(`${this.baseUrl}/reports/revenue`, { params });
  }

  // Complaints
  createComplaint(payload: any): Observable<any> { return this.http.post(`${this.baseUrl}/complaints`, payload); }
  listComplaints(): Observable<any[]> { return this.http.get<any[]>(`${this.baseUrl}/complaints`); }
}
