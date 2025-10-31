import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgIf, NgFor, NgClass } from '@angular/common';
import { ComplaintApiService } from '../../core/services/complaint-api.service';
import { OrgApiService } from '../../core/services/org-api.service';
import { UserApiService } from '../../core/services/user-api.service';
import { Complaint, CreateComplaintRequest } from '../../core/models/complaint.model';
import { Organization } from '../../core/models/organization.model';
import { UserProfile } from '../../core/models/user.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-complaint-form-dialog',
  standalone: true,
  imports: [NgIf, NgFor, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Complaint' : 'Submit Complaint' }}</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <mat-dialog-content class="space-y-4">
        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Organization</mat-label>
          <mat-select formControlName="organizationId" required>
            <mat-option *ngFor="let org of organizations()" [value]="org.id">
              {{ org.name }}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('organizationId')?.hasError('required')">Organization is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Reported By</mat-label>
          <mat-select formControlName="reportedById" required>
            <mat-option *ngFor="let user of users()" [value]="user.id">
              {{ user.firstName }} {{ user.lastName }} ({{ user.email }})
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('reportedById')?.hasError('required')">Reporter is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Title</mat-label>
          <input matInput formControlName="title" placeholder="Brief description of the issue" required maxlength="160">
          <mat-hint align="end">{{ form.get('title')?.value?.length || 0 }}/160</mat-hint>
          <mat-error *ngIf="form.get('title')?.hasError('required')">Title is required</mat-error>
          <mat-error *ngIf="form.get('title')?.hasError('maxlength')">Maximum 160 characters</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="5" placeholder="Detailed description of the complaint" required maxlength="1000"></textarea>
          <mat-hint align="end">{{ form.get('description')?.value?.length || 0 }}/1000</mat-hint>
          <mat-error *ngIf="form.get('description')?.hasError('required')">Description is required</mat-error>
          <mat-error *ngIf="form.get('description')?.hasError('maxlength')">Maximum 1000 characters</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status" required>
            <mat-option value="OPEN">Open</mat-option>
            <mat-option value="IN_PROGRESS">In Progress</mat-option>
            <mat-option value="RESOLVED">Resolved</mat-option>
            <mat-option value="CLOSED">Closed</mat-option>
          </mat-select>
        </mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button type="button" [mat-dialog-close]="null">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Saving...' : (data ? 'Update' : 'Submit') }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [`
    mat-dialog-content {
      min-width: 500px;
      max-height: 70vh;
      padding: 24px;
    }
    .w-full { width: 100%; }
    .space-y-4 > * + * { margin-top: 16px; }
  `]
})
export class ComplaintFormDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly complaintApi = inject(ComplaintApiService);
  private readonly orgApi = inject(OrgApiService);
  private readonly userApi = inject(UserApiService);
  private readonly dialogRef = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  data?: Complaint;
  loading = signal(false);
  organizations = signal<Organization[]>([]);
  users = signal<UserProfile[]>([]);

  readonly form = this.fb.nonNullable.group({
    organizationId: [null as number | null, Validators.required],
    reportedById: [null as number | null, Validators.required],
    title: ['', [Validators.required, Validators.maxLength(160)]],
    description: ['', [Validators.required, Validators.maxLength(1000)]],
    status: ['OPEN']
  });

  constructor() {
    this.loadDropdownData();
  }

  loadDropdownData() {
    this.orgApi.getOrganizations().subscribe({
      next: (response) => this.organizations.set(response.data),
      error: () => this.snackBar.open('Failed to load organizations', undefined, { duration: 3000 })
    });

    this.userApi.getUsers({ page: 0, size: 100 }).subscribe({
      next: (response) => this.users.set(response.data.content),
      error: () => this.snackBar.open('Failed to load users', undefined, { duration: 3000 })
    });
  }

  setData(complaint?: Complaint) {
    this.data = complaint;
    if (complaint) {
      this.form.patchValue({
        organizationId: complaint.organizationId,
        reportedById: complaint.reportedById,
        title: complaint.title,
        description: complaint.description,
        status: complaint.status
      });
    }
  }

  onSubmit() {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    const request: CreateComplaintRequest = this.form.getRawValue() as CreateComplaintRequest;

    const operation = this.data
      ? this.complaintApi.updateComplaint(this.data.id, request)
      : this.complaintApi.createComplaint(request);

    operation.pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => {
        this.snackBar.open(response.message || 'Complaint saved successfully', undefined, { duration: 3000 });
        this.dialogRef.closeAll();
        // Signal success to parent component instead of page reload
      },
      error: (error) => {
        const errorMessage = error.error?.message || 'Failed to save complaint';
        this.snackBar.open(errorMessage, undefined, { duration: 4000 });
      }
    });
  }
}

@Component({
  selector: 'app-complaints',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatTableModule, MatProgressSpinnerModule, MatButtonModule, MatIconModule, MatTooltipModule, NgIf, NgClass],
  templateUrl: './complaints.component.html',
  styleUrl: './complaints.component.scss'
})
export class ComplaintsComponent implements OnInit {
  private readonly complaintApi = inject(ComplaintApiService);
  private readonly dialog = inject(MatDialog);

  readonly displayedColumns = ['title', 'organization', 'reportedBy', 'status', 'actions'];
  readonly loading = signal(false);
  readonly complaints = signal<Complaint[]>([]);

  ngOnInit() {
    // Load data in ngOnInit instead of constructor
    // This ensures the component is fully initialized and auth guard has completed
    this.loadComplaints();
  }

  loadComplaints(): void {
    this.loading.set(true);
    this.complaintApi.getAllComplaints().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => this.complaints.set(response.data),
      error: (error) => {
        console.error('Failed to load complaints:', error);
        // Don't clear the complaints list on error - keep existing data visible
        // Only clear if we have no data at all
        if (this.complaints().length === 0) {
          this.complaints.set([]);
        }
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(ComplaintFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as ComplaintFormDialogComponent;
    instance.setData();

    // Reload complaints when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadComplaints();
    });
  }

  openEditDialog(complaint: Complaint): void {
    const dialogRef = this.dialog.open(ComplaintFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as ComplaintFormDialogComponent;
    instance.setData(complaint);

    // Reload complaints when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadComplaints();
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'OPEN': return 'badge-danger';
      case 'IN_PROGRESS': return 'badge-warning';
      case 'RESOLVED': return 'badge-success';
      case 'CLOSED': return 'badge-secondary';
      default: return 'badge-secondary';
    }
  }

  getStatusLabel(status: string): string {
    return status.replace('_', ' ').split(' ').map(word =>
      word.charAt(0) + word.slice(1).toLowerCase()
    ).join(' ');
  }
}
