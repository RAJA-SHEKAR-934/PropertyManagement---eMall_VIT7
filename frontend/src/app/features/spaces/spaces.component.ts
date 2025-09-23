import { Component } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

@Component({
  selector: 'app-spaces',
  templateUrl: './spaces.component.html',
  styleUrl: './spaces.component.scss'
})
export class SpacesComponent {
  selectedSpace: string | null = null;

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    height: 600,
    selectable: true,
    dateClick: (info) => this.onDateClick(info.dateStr),
    events: []
  };

  spaces = [
    { id: 'shop-small-weekday', name: 'Shop - Small (Weekdays - Day Wise)', price: 1000 },
    { id: 'atrium-south-hour', name: 'Atrium - South (Hour Wise)', price: 750 },
    { id: 'marketing-banner-weekday', name: 'Marketing Banner (Weekday)', price: 1000 },
  ];

  choose(spaceId: string): void {
    this.selectedSpace = spaceId;
  }

  private onDateClick(dateStr: string): void {
    if (!this.selectedSpace) { return; }
    alert(`Requested booking for ${this.selectedSpace} on ${dateStr}`);
    // TODO: open dialog and submit to backend
  }
}
