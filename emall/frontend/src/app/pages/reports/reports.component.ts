import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ReportService } from './services/report.service';
import { ReportDateRange } from './models/report.model';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  filterForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private reportService: ReportService
  ) {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 3); // Default to last 3 months

    this.filterForm = this.fb.group({
      startDate: [startDate],
      endDate: [endDate],
      reportType: ['all']
    });
  }

  ngOnInit(): void {
    this.onFilterChange();
  }

  onFilterChange(): void {
    const formValue = this.filterForm.value;
    const dateRange: ReportDateRange = {
      start: formValue.startDate,
      end: formValue.endDate
    };

    this.isLoading = true;
    
    // Update all report components with new date range
    this.reportService.updateDateRange(dateRange);
    
    // Simulate loading time
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }

  onExportReports(): void {
    const dateRange: ReportDateRange = {
      start: this.filterForm.value.startDate,
      end: this.filterForm.value.endDate
    };
    
    this.reportService.exportReports(dateRange).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `emall-reports-${this.formatDate(dateRange.start)}-to-${this.formatDate(dateRange.end)}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}