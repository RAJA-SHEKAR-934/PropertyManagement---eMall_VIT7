import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/auth.model';
import { PagedResponse } from '../models/page.model';
import { UserProfile } from '../models/user.model';

export interface UserListParams {
  page?: number;
  size?: number;
}

@Injectable({ providedIn: 'root' })
export class UserApiService {
  private readonly http = inject(HttpClient);

  getUsers(params: UserListParams = {}): Observable<ApiResponse<PagedResponse<UserProfile>>> {
    const httpParams = new HttpParams({ fromObject: {
      page: params.page?.toString() ?? '0',
      size: params.size?.toString() ?? '20'
    }});
    return this.http.get<ApiResponse<PagedResponse<UserProfile>>>(`${environment.apiUrl}/api/users`, { params: httpParams });
  }
}
