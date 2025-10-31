import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgIf } from '@angular/common';
import { OrgApiService, OrganizationCreateRequest } from '../../core/services/org-api.service';
import { Organization } from '../../core/models/organization.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-org-form-dialog',
  standalone: true,
  imports: [NgIf, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Organization' : 'Add New Organization' }}</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <mat-dialog-content class="space-y-4">
        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Organization Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g., ABC Corporation" required>
          <mat-error *ngIf="form.get('name')?.hasError('required')">Name is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Organization Code</mat-label>
          <input matInput formControlName="code" placeholder="e.g., ABC" required>
          <mat-error *ngIf="form.get('code')?.hasError('required')">Code is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3" placeholder="Brief description"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Contact Email</mat-label>
          <input matInput formControlName="contactEmail" type="email" placeholder="contact@example.com">
          <mat-error *ngIf="form.get('contactEmail')?.hasError('email')">Invalid email format</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Contact Phone</mat-label>
          <input matInput formControlName="contactPhone" placeholder="+1 234 567 8900">
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Website</mat-label>
          <input matInput formControlName="website" placeholder="https://example.com">
        </mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button type="button" [mat-dialog-close]="null">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Saving...' : (data ? 'Update' : 'Create') }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [`
    mat-dialog-content {
      min-width: 500px;
      max-height: 70vh;
    }
  `]
})
export class OrgFormDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly orgApi = inject(OrgApiService);
  private readonly dialogRef = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  data?: Organization;
  loading = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    code: ['', Validators.required],
    description: [''],
    contactEmail: ['', Validators.email],
    contactPhone: [''],
    website: ['']
  });

  setData(org?: Organization) {
    this.data = org;
    if (org) {
      this.form.patchValue({
        name: org.name,
        code: org.code,
        description: org.description || '',
        contactEmail: org.contactEmail || '',
        contactPhone: org.contactPhone || '',
        website: org.website || ''
      });
    }
  }

  onSubmit() {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    const request: OrganizationCreateRequest = this.form.getRawValue();

    const operation = this.data
      ? this.orgApi.updateOrganization(this.data.id, request)
      : this.orgApi.createOrganization(request);

    operation.pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => {
        this.snackBar.open(response.message || 'Organization saved successfully', undefined, { duration: 3000 });
        this.dialogRef.closeAll();
        // Signal success to parent component instead of page reload
      },
      error: (error) => {
        const errorMessage = error.error?.message || 'Failed to save organization';
        this.snackBar.open(errorMessage, undefined, { duration: 4000 });
      }
    });
  }
}

@Component({
  selector: 'app-orgs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatTableModule, MatProgressSpinnerModule, MatButtonModule, MatIconModule, MatTooltipModule, NgIf],
  templateUrl: './orgs.component.html',
  styleUrl: './orgs.component.scss'
})
export class OrgsComponent implements OnInit {
  private readonly orgApi = inject(OrgApiService);
  private readonly dialog = inject(MatDialog);

  readonly displayedColumns = ['name', 'code', 'contact', 'website', 'actions'];
  readonly loading = signal(false);
  readonly organizations = signal<Organization[]>([]);

  ngOnInit() {
    // Load data in ngOnInit instead of constructor
    // This ensures the component is fully initialized and auth guard has completed
    this.loadOrganizations();
  }

  loadOrganizations(): void {
    this.loading.set(true);
    this.orgApi.getOrganizations().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: ({ data }) => this.organizations.set(data),
      error: (error) => {
        console.error('Failed to load organizations:', error);
        // Don't clear the organizations list on error - keep existing data visible
        // Only clear if we have no data at all
        if (this.organizations().length === 0) {
          this.organizations.set([]);
        }
        // TODO: Show error notification to user
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(OrgFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as OrgFormDialogComponent;
    instance.setData();

    // Reload organizations when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadOrganizations();
    });
  }

  openEditDialog(org: Organization): void {
    const dialogRef = this.dialog.open(OrgFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as OrgFormDialogComponent;
    instance.setData(org);

    // Reload organizations when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadOrganizations();
    });
  }
}
