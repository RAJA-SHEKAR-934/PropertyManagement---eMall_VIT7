import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { UserApiService } from '../../core/services/user-api.service';
import { UserProfile } from '../../core/models/user.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-users',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatTableModule, MatPaginatorModule, MatProgressSpinnerModule, MatIconModule, NgIf, AsyncPipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  private readonly userApi = inject(UserApiService);

  readonly displayedColumns = ['name', 'email', 'roles', 'organization'];

  readonly loading = signal(false);
  readonly users = signal<UserProfile[]>([]);
  readonly total = signal(0);
  readonly pageSize = signal(10);
  readonly pageIndex = signal(0);

  readonly hasData = computed(() => !this.loading() && this.users().length > 0);

  constructor() {
    this.loadUsers();
  }

  loadUsers(event?: PageEvent): void {
    if (event) {
      this.pageSize.set(event.pageSize);
      this.pageIndex.set(event.pageIndex);
    }
    this.loading.set(true);
    this.userApi
      .getUsers({ page: this.pageIndex(), size: this.pageSize() })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe(({ data }) => {
        this.users.set(data.content);
        this.total.set(data.totalElements);
      });
  }
}
