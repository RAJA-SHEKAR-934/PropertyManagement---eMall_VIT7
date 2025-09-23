import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgIf } from '@angular/common';
import { OrgApiService } from '../../core/services/org-api.service';
import { Organization } from '../../core/models/organization.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-orgs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatTableModule, MatProgressSpinnerModule, NgIf],
  templateUrl: './orgs.component.html',
  styleUrl: './orgs.component.scss'
})
export class OrgsComponent {
  private readonly orgApi = inject(OrgApiService);

  readonly displayedColumns = ['name', 'code', 'contact', 'website'];
  readonly loading = signal(false);
  readonly organizations = signal<Organization[]>([]);

  constructor() {
    this.loadOrganizations();
  }

  loadOrganizations(): void {
    this.loading.set(true);
    this.orgApi.getOrganizations().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe(({ data }) => this.organizations.set(data));
  }
}
