import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-complaints',
  templateUrl: './complaints.component.html',
  styleUrl: './complaints.component.scss'
})
export class ComplaintsComponent {
  constructor(private fb: FormBuilder) {}

  readonly form = this.fb.group({
    category: ['electrical', Validators.required],
    details: ['', [Validators.required, Validators.minLength(10)]],
  });

  complaints: Array<{ id: number; category: string; details: string; createdAt: Date; status: 'Open' | 'In-Progress' | 'Closed' }>= [
    { id: 1, category: 'electrical', details: 'Light flickering near Shop 12', createdAt: new Date(), status: 'Open' },
  ];

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const value = this.form.value;
    this.complaints.unshift({
      id: Date.now(),
      category: String(value.category),
      details: String(value.details),
      createdAt: new Date(),
      status: 'Open'
    });
    this.form.reset({ category: 'electrical', details: '' });
  }
}
