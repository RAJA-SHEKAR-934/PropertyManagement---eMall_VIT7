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
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgIf, NgFor, NgClass, DatePipe } from '@angular/common';
import { BookingApiService } from '../../core/services/booking-api.service';
import { SpaceApiService } from '../../core/services/space-api.service';
import { UserApiService } from '../../core/services/user-api.service';
import { Booking, CreateBookingRequest } from '../../core/models/booking.model';
import { BusinessSpace } from '../../core/models/space.model';
import { UserProfile } from '../../core/models/user.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-booking-form-dialog',
  standalone: true,
  imports: [NgIf, NgFor, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Booking' : 'New Booking' }}</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <mat-dialog-content class="space-y-4">
        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Business Space</mat-label>
          <mat-select formControlName="businessSpaceId" required>
            <mat-option *ngFor="let space of spaces()" [value]="space.id">
              {{ space.name }} ({{ space.spaceTypeName }})
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('businessSpaceId')?.hasError('required')">Space is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>User</mat-label>
          <mat-select formControlName="userId" required>
            <mat-option *ngFor="let user of users()" [value]="user.id">
              {{ user.firstName }} {{ user.lastName }} ({{ user.email }})
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('userId')?.hasError('required')">User is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Start Date</mat-label>
          <input matInput [matDatepicker]="startPicker" formControlName="startDate" required>
          <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
          <mat-datepicker #startPicker></mat-datepicker>
          <mat-error *ngIf="form.get('startDate')?.hasError('required')">Start date is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>End Date</mat-label>
          <input matInput [matDatepicker]="endPicker" formControlName="endDate" required>
          <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
          <mat-datepicker #endPicker></mat-datepicker>
          <mat-error *ngIf="form.get('endDate')?.hasError('required')">End date is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Total Amount</mat-label>
          <input matInput type="number" formControlName="totalAmount" placeholder="0.00">
          <span matPrefix>$&nbsp;</span>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status" required>
            <mat-option value="DRAFT">Draft</mat-option>
            <mat-option value="CONFIRMED">Confirmed</mat-option>
            <mat-option value="CANCELLED">Cancelled</mat-option>
            <mat-option value="COMPLETED">Completed</mat-option>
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
export class BookingFormDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly bookingApi = inject(BookingApiService);
  private readonly spaceApi = inject(SpaceApiService);
  private readonly userApi = inject(UserApiService);
  private readonly dialogRef = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  data?: Booking;
  loading = signal(false);
  spaces = signal<BusinessSpace[]>([]);
  users = signal<UserProfile[]>([]);

  readonly form = this.fb.nonNullable.group({
    businessSpaceId: [null as number | null, Validators.required],
    userId: [null as number | null, Validators.required],
    startDate: [null as Date | null, Validators.required],
    endDate: [null as Date | null, Validators.required],
    totalAmount: [null as number | null],
    status: ['DRAFT']
  });

  constructor() {
    this.loadDropdownData();
  }

  loadDropdownData() {
    this.spaceApi.getAllSpaces().subscribe({
      next: (response) => this.spaces.set(response.data),
      error: () => this.snackBar.open('Failed to load spaces', undefined, { duration: 3000 })
    });

    this.userApi.getUsers({ page: 0, size: 100 }).subscribe({
      next: (response) => this.users.set(response.data.content),
      error: () => this.snackBar.open('Failed to load users', undefined, { duration: 3000 })
    });
  }

  setData(booking?: Booking) {
    this.data = booking;
    if (booking) {
      this.form.patchValue({
        businessSpaceId: booking.businessSpaceId,
        userId: booking.userId,
        startDate: new Date(booking.startDate),
        endDate: new Date(booking.endDate),
        totalAmount: booking.totalAmount,
        status: booking.status
      });
    }
  }

  onSubmit() {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    const formValue = this.form.getRawValue();

    const request: CreateBookingRequest = {
      businessSpaceId: formValue.businessSpaceId!,
      userId: formValue.userId!,
      startDate: formValue.startDate!.toISOString().split('T')[0],
      endDate: formValue.endDate!.toISOString().split('T')[0],
      totalAmount: formValue.totalAmount ?? undefined,
      status: formValue.status
    };

    const operation = this.data
      ? this.bookingApi.updateBooking(this.data.id, request)
      : this.bookingApi.createBooking(request);

    operation.pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => {
        this.snackBar.open(response.message || 'Booking saved successfully', undefined, { duration: 3000 });
        this.dialogRef.closeAll();
        // Signal success to parent component instead of page reload
      },
      error: (error) => {
        const errorMessage = error.error?.message || 'Failed to save booking';
        this.snackBar.open(errorMessage, undefined, { duration: 4000 });
      }
    });
  }
}

@Component({
  selector: 'app-bookings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatTableModule, MatProgressSpinnerModule, MatButtonModule, MatIconModule, MatTooltipModule, NgIf, NgClass, DatePipe],
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.scss'
})
export class BookingsComponent implements OnInit {
  private readonly bookingApi = inject(BookingApiService);
  private readonly dialog = inject(MatDialog);

  readonly displayedColumns = ['space', 'user', 'startDate', 'endDate', 'amount', 'status', 'actions'];
  readonly loading = signal(false);
  readonly bookings = signal<Booking[]>([]);

  ngOnInit() {
    // Load data in ngOnInit instead of constructor
    // This ensures the component is fully initialized and auth guard has completed
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading.set(true);
    this.bookingApi.getAllBookings().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => this.bookings.set(response.data),
      error: (error) => {
        console.error('Failed to load bookings:', error);
        // Don't clear the bookings list on error - keep existing data visible
        // Only clear if we have no data at all
        if (this.bookings().length === 0) {
          this.bookings.set([]);
        }
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(BookingFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as BookingFormDialogComponent;
    instance.setData();

    // Reload bookings when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadBookings();
    });
  }

  openEditDialog(booking: Booking): void {
    const dialogRef = this.dialog.open(BookingFormDialogComponent, {
      width: '600px',
      disableClose: true
    });
    const instance = dialogRef.componentInstance as BookingFormDialogComponent;
    instance.setData(booking);

    // Reload bookings when dialog closes
    dialogRef.afterClosed().subscribe(() => {
      this.loadBookings();
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'CONFIRMED': return 'badge-success';
      case 'COMPLETED': return 'badge-primary';
      case 'CANCELLED': return 'badge-danger';
      case 'DRAFT': return 'badge-secondary';
      default: return 'badge-secondary';
    }
  }

  getStatusLabel(status: string): string {
    return status.charAt(0) + status.slice(1).toLowerCase();
  }
}
