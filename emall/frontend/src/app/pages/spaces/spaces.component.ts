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
import { MatChipsModule } from '@angular/material/chips';
import { NgIf, NgFor, NgClass } from '@angular/common';
import { SpaceApiService } from '../../core/services/space-api.service';
import { OrgApiService } from '../../core/services/org-api.service';
import { BusinessSpace, SpaceType, CreateSpaceRequest } from '../../core/models/space.model';
import { Organization } from '../../core/models/organization.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-space-form-dialog',
  standalone: true,
  imports: [NgIf, NgFor, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Space' : 'Add New Space' }}</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <mat-dialog-content class="space-y-4">
        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Space Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g., Conference Room A" required>
          <mat-error *ngIf="form.get('name')?.hasError('required')">Name is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Space Type</mat-label>
          <mat-select formControlName="spaceTypeId" required>
            <mat-option *ngFor="let type of spaceTypes()" [value]="type.id">
              {{ type.name }}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('spaceTypeId')?.hasError('required')">Space type is required</mat-error>
        </mat-form-field>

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
          <mat-label>Floor Area (sq ft)</mat-label>
          <input matInput type="number" formControlName="floorAreaSqft" placeholder="e.g., 500" required>
          <mat-error *ngIf="form.get('floorAreaSqft')?.hasError('required')">Floor area is required</mat-error>
          <mat-error *ngIf="form.get('floorAreaSqft')?.hasError('min')">Must be positive</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status" required>
            <mat-option value="AVAILABLE">Available</mat-option>
            <mat-option value="OCCUPIED">Occupied</mat-option>
            <mat-option value="MAINTENANCE">Maintenance</mat-option>
          </mat-select>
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
      padding: 24px;
    }
    .w-full { width: 100%; }
    .space-y-4 > * + * { margin-top: 16px; }
  `]
})
export class SpaceFormDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly spaceApi = inject(SpaceApiService);
  private readonly orgApi = inject(OrgApiService);
  private readonly dialogRef = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  data?: BusinessSpace;
  loading = signal(false);
  spaceTypes = signal<SpaceType[]>([]);
  organizations = signal<Organization[]>([]);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    spaceTypeId: [null as number | null, Validators.required],
    organizationId: [null as number | null, Validators.required],
    floorAreaSqft: [null as number | null, [Validators.required, Validators.min(1)]],
    status: ['AVAILABLE']
  });

  constructor() {
    this.loadDropdownData();
  }

  loadDropdownData() {
    this.spaceApi.getSpaceTypes().subscribe({
      next: (response) => this.spaceTypes.set(response.data),
      error: () => this.snackBar.open('Failed to load space types', undefined, { duration: 3000 })
    });

    this.orgApi.getOrganizations().subscribe({
      next: (response) => this.organizations.set(response.data),
      error: () => this.snackBar.open('Failed to load organizations', undefined, { duration: 3000 })
    });
  }

  setData(space?: BusinessSpace) {
    this.data = space;
    if (space) {
      this.form.patchValue({
        name: space.name,
        spaceTypeId: space.spaceTypeId,
        organizationId: space.organizationId,
        floorAreaSqft: space.floorAreaSqft,
        status: space.status
      });
    }
  }

  onSubmit() {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    const request: CreateSpaceRequest = this.form.getRawValue() as CreateSpaceRequest;

    const operation = this.data
      ? this.spaceApi.updateSpace(this.data.id, request)
      : this.spaceApi.createSpace(request);

    operation.pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => {
        this.snackBar.open(response.message || 'Space saved successfully', undefined, { duration: 3000 });
        this.dialogRef.closeAll();
        // Signal success to parent component instead of page reload
      },
      error: (error) => {
        const errorMessage = error.error?.message || 'Failed to save space';
        this.snackBar.open(errorMessage, undefined, { duration: 4000 });
      }
    });
  }
}

@Component({
  selector: 'app-spaces',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatTableModule, MatProgressSpinnerModule, MatButtonModule, MatIconModule, MatTooltipModule, MatChipsModule, NgIf, NgClass],
  templateUrl: './spaces.component.html',
  styleUrl: './spaces.component.scss'
})
export class SpacesComponent implements OnInit {
  private readonly spaceApi = inject(SpaceApiService);
  private readonly dialog = inject(MatDialog);

  readonly displayedColumns = ['name', 'type', 'organization', 'area', 'status', 'actions'];
  readonly loading = signal(false);
  readonly spaces = signal<BusinessSpace[]>([]);

  ngOnInit() {
    // Load data in ngOnInit instead of constructor
    // This ensures the component is fully initialized and auth guard has completed
    this.loadSpaces();
  }

  loadSpaces(): void {
    this.loading.set(true);
    this.spaceApi.getAllSpaces().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => this.spaces.set(response.data),
      error: (error) => {
        console.error('Failed to load spaces:', error);
        // Don't clear the spaces list on error - keep existing data visible
        // Only clear if we have no data at all
        if (this.spaces().length === 0) {
          this.spaces.set([]);
        }
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(SpaceFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as SpaceFormDialogComponent;
    instance.setData();

    // Reload spaces when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadSpaces();
    });
  }

  openEditDialog(space: BusinessSpace): void {
    const dialogRef = this.dialog.open(SpaceFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as SpaceFormDialogComponent;
    instance.setData(space);

    // Reload spaces when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadSpaces();
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'AVAILABLE': return 'badge-success';
      case 'OCCUPIED': return 'badge-primary';
      case 'MAINTENANCE': return 'badge-warning';
      default: return 'badge-secondary';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'AVAILABLE': return 'Available';
      case 'OCCUPIED': return 'Occupied';
      case 'MAINTENANCE': return 'Maintenance';
      default: return status;
    }
  }
}
