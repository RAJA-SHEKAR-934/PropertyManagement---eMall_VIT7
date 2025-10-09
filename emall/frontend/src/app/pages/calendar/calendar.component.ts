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
    editable: true,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    weekends: true,
    select: this.handleDateSelect.bind(this),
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

  handleDateSelect(selectInfo: DateSelectArg): void {
    const dialogRef = this.dialog.open(CalendarEventDialogComponent, {
      width: '500px',
      data: {
        start: selectInfo.start,
        end: selectInfo.end,
        allDay: selectInfo.allDay
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.calendarService.createEvent(result).subscribe(event => {
          this.loadEvents();
        });
      }
      selectInfo.view.calendar.unselect();
    });
  }

  handleEventClick(clickInfo: EventClickArg): void {
    const event = this.currentEvents.find(e => e.id === clickInfo.event.id);
    if (event) {
      const dialogRef = this.dialog.open(CalendarEventDialogComponent, {
        width: '500px',
        data: { ...event, isEdit: true }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result === 'delete') {
          this.calendarService.deleteEvent(event.id).subscribe(() => {
            this.loadEvents();
          });
        } else if (result) {
          this.calendarService.updateEvent({ ...result, id: event.id }).subscribe(() => {
            this.loadEvents();
          });
        }
      });
    }
  }

  handleEvents(events: any[]): void {
    // This is called whenever the events are rendered
    // Can be used for additional event handling if needed
  }
}