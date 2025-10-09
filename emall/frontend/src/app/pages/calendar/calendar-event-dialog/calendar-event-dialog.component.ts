import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CalendarEvent, CalendarEventType, EVENT_TYPE_LABELS, CreateCalendarEventRequest } from '../models/calendar-event.model';

export interface CalendarEventDialogData {
  start?: Date;
  end?: Date;
  allDay?: boolean;
  isEdit?: boolean;
  event?: CalendarEvent;
}

@Component({
  selector: 'app-calendar-event-dialog',
  templateUrl: './calendar-event-dialog.component.html',
  styleUrls: ['./calendar-event-dialog.component.scss']
})
export class CalendarEventDialogComponent implements OnInit {
  eventForm: FormGroup;
  eventTypes: { value: CalendarEventType; label: string }[] = [];
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CalendarEventDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CalendarEventDialogData
  ) {
    this.isEditMode = data.isEdit || false;
    this.eventTypes = Object.entries(EVENT_TYPE_LABELS).map(([value, label]) => ({
      value: value as CalendarEventType,
      label
    }));

    this.eventForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', Validators.maxLength(500)],
      eventType: [CalendarEventType.BOOKING, Validators.required],
      start: [null, Validators.required],
      end: [null],
      allDay: [false],
      spaceId: [null]
    });
  }

  ngOnInit(): void {
    if (this.isEditMode && this.data.event) {
      this.populateForm(this.data.event);
    } else {
      // New event - populate with selection data
      this.eventForm.patchValue({
        start: this.data.start,
        end: this.data.end,
        allDay: this.data.allDay || false
      });
    }

    // Watch allDay changes to handle end date requirement
    this.eventForm.get('allDay')?.valueChanges.subscribe(allDay => {
      const endControl = this.eventForm.get('end');
      if (allDay) {
        endControl?.clearValidators();
        endControl?.setValue(null);
      } else {
        endControl?.setValidators([Validators.required]);
      }
      endControl?.updateValueAndValidity();
    });
  }

  private populateForm(event: CalendarEvent): void {
    this.eventForm.patchValue({
      title: event.title,
      description: event.description || '',
      eventType: event.eventType,
      start: event.start,
      end: event.end,
      allDay: event.allDay || false,
      spaceId: event.spaceId
    });
  }

  onSave(): void {
    if (this.eventForm.valid) {
      const formValue = this.eventForm.value;
      
      const eventData: CreateCalendarEventRequest = {
        title: formValue.title,
        description: formValue.description,
        eventType: formValue.eventType,
        start: formValue.start,
        end: formValue.allDay ? undefined : formValue.end,
        allDay: formValue.allDay,
        spaceId: formValue.spaceId
      };

      this.dialogRef.close(eventData);
    }
  }

  onDelete(): void {
    if (this.isEditMode) {
      this.dialogRef.close('delete');
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  get isFormValid(): boolean {
    return this.eventForm.valid;
  }

  get isAllDay(): boolean {
    return this.eventForm.get('allDay')?.value || false;
  }
}