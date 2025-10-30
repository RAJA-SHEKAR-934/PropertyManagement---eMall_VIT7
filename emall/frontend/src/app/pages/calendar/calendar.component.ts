import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventClickArg, DateSelectArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import { CalendarService } from './services/calendar.service';
import { CalendarEventDialogComponent } from './calendar-event-dialog/calendar-event-dialog.component';
import { CalendarEvent, CalendarEventType } from './models/calendar-event.model';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent implements OnInit {
  @ViewChild('calendar') calendarComponent!: FullCalendarComponent;

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },
    editable: false,        // Calendar is read-only
    selectable: false,      // Disable date selection
    selectMirror: false,
    dayMaxEvents: true,
    weekends: true,
    eventClick: this.handleEventClick.bind(this),
    eventsSet: this.handleEvents.bind(this),
    height: 'auto',
    events: []
  };

  currentEvents: CalendarEvent[] = [];

  constructor(
    private calendarService: CalendarService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  private loadEvents(): void {
    this.calendarService.getEvents().subscribe(events => {
      this.calendarOptions.events = events.map(event => ({
        id: event.id,
        title: event.title,
        start: event.start,
        end: event.end,
        allDay: event.allDay,
        backgroundColor: this.getEventColor(event.eventType),
        borderColor: this.getEventColor(event.eventType),
        extendedProps: {
          description: event.description,
          eventType: event.eventType,
          spaceId: event.spaceId,
          userId: event.userId
        }
      }));
    });
  }

  private getEventColor(eventType: CalendarEventType): string {
    const colors = {
      [CalendarEventType.BOOKING]: '#2196F3',
      [CalendarEventType.MAINTENANCE]: '#FF9800',
      [CalendarEventType.INSPECTION]: '#4CAF50',
      [CalendarEventType.MEETING]: '#9C27B0',
      [CalendarEventType.OTHER]: '#607D8B'
    };
    return colors[eventType] || '#2196F3';
  }

  handleEventClick(clickInfo: EventClickArg): void {
    // Display booking details in a read-only view
    const eventData = clickInfo.event;
    const extendedProps = eventData.extendedProps;

    // Show booking information - redirect to Bookings page would be ideal
    alert(
      `Booking Details:\n\n` +
      `Title: ${eventData.title}\n` +
      `Start: ${eventData.start?.toLocaleDateString()}\n` +
      `End: ${eventData.end?.toLocaleDateString()}\n` +
      `Description: ${extendedProps['description'] || 'N/A'}\n\n` +
      `To edit this booking, please visit the Bookings page.`
    );
  }

  handleEvents(events: any[]): void {
    // This is called whenever the events are rendered
    // Can be used for additional event handling if needed
  }
}