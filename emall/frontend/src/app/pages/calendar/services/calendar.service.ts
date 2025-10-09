import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { CalendarEvent, CalendarEventType, CreateCalendarEventRequest, UpdateCalendarEventRequest, CalendarEventFilter, EVENT_TYPE_COLORS } from '../models/calendar-event.model';

@Injectable({
  providedIn: 'root'
})
export class CalendarService {
  private readonly STORAGE_KEY = 'emall_calendar_events';
  private eventsSubject = new BehaviorSubject<CalendarEvent[]>([]);
  public events$ = this.eventsSubject.asObservable();

  constructor() {
    this.loadEventsFromStorage();
  }

  getEvents(filter?: CalendarEventFilter): Observable<CalendarEvent[]> {
    return this.events$.pipe(
      map(events => this.applyFilter(events, filter)),
      delay(100) // Simulate API delay
    );
  }

  getEventById(id: string): Observable<CalendarEvent | undefined> {
    return this.events$.pipe(
      map(events => events.find(event => event.id === id)),
      delay(50)
    );
  }

  createEvent(request: CreateCalendarEventRequest): Observable<CalendarEvent> {
    const newEvent: CalendarEvent = {
      id: this.generateId(),
      ...request,
      userId: this.getCurrentUserId(),
      color: EVENT_TYPE_COLORS[request.eventType],
      backgroundColor: EVENT_TYPE_COLORS[request.eventType],
      borderColor: EVENT_TYPE_COLORS[request.eventType],
      textColor: '#ffffff',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentEvents = this.eventsSubject.value;
    const updatedEvents = [...currentEvents, newEvent];
    this.eventsSubject.next(updatedEvents);
    this.saveEventsToStorage(updatedEvents);

    return of(newEvent).pipe(delay(200));
  }

  updateEvent(request: UpdateCalendarEventRequest): Observable<CalendarEvent> {
    const currentEvents = this.eventsSubject.value;
    const eventIndex = currentEvents.findIndex(event => event.id === request.id);
    
    if (eventIndex === -1) {
      throw new Error('Event not found');
    }

    const updatedEvent: CalendarEvent = {
      ...currentEvents[eventIndex],
      ...request,
      color: EVENT_TYPE_COLORS[request.eventType],
      backgroundColor: EVENT_TYPE_COLORS[request.eventType],
      borderColor: EVENT_TYPE_COLORS[request.eventType],
      updatedAt: new Date()
    };

    const updatedEvents = [...currentEvents];
    updatedEvents[eventIndex] = updatedEvent;
    this.eventsSubject.next(updatedEvents);
    this.saveEventsToStorage(updatedEvents);

    return of(updatedEvent).pipe(delay(200));
  }

  deleteEvent(id: string): Observable<boolean> {
    const currentEvents = this.eventsSubject.value;
    const updatedEvents = currentEvents.filter(event => event.id !== id);
    this.eventsSubject.next(updatedEvents);
    this.saveEventsToStorage(updatedEvents);

    return of(true).pipe(delay(200));
  }

  private applyFilter(events: CalendarEvent[], filter?: CalendarEventFilter): CalendarEvent[] {
    if (!filter) {
      return events;
    }

    return events.filter(event => {
      if (filter.eventType && event.eventType !== filter.eventType) {
        return false;
      }
      if (filter.spaceId && event.spaceId !== filter.spaceId) {
        return false;
      }
      if (filter.userId && event.userId !== filter.userId) {
        return false;
      }
      if (filter.startDate && event.start < filter.startDate) {
        return false;
      }
      if (filter.endDate && event.start > filter.endDate) {
        return false;
      }
      return true;
    });
  }

  private loadEventsFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const events = JSON.parse(stored).map((event: any) => ({
          ...event,
          start: new Date(event.start),
          end: event.end ? new Date(event.end) : undefined,
          createdAt: event.createdAt ? new Date(event.createdAt) : undefined,
          updatedAt: event.updatedAt ? new Date(event.updatedAt) : undefined
        }));
        this.eventsSubject.next(events);
      } else {
        // Initialize with sample data
        this.initializeSampleData();
      }
    } catch (error) {
      console.error('Error loading calendar events from storage:', error);
      this.initializeSampleData();
    }
  }

  private saveEventsToStorage(events: CalendarEvent[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(events));
    } catch (error) {
      console.error('Error saving calendar events to storage:', error);
    }
  }

  private initializeSampleData(): void {
    const now = new Date();
    const sampleEvents: CalendarEvent[] = [
      {
        id: '1',
        title: 'Property Inspection - Unit 101',
        start: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 10, 0),
        end: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 11, 0),
        eventType: CalendarEventType.INSPECTION,
        description: 'Quarterly inspection of Unit 101',
        spaceId: 101,
        userId: this.getCurrentUserId(),
        color: EVENT_TYPE_COLORS[CalendarEventType.INSPECTION],
        backgroundColor: EVENT_TYPE_COLORS[CalendarEventType.INSPECTION],
        borderColor: EVENT_TYPE_COLORS[CalendarEventType.INSPECTION],
        textColor: '#ffffff',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        title: 'Maintenance - HVAC System',
        start: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3, 14, 0),
        end: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3, 16, 0),
        eventType: CalendarEventType.MAINTENANCE,
        description: 'Scheduled HVAC maintenance for Building A',
        userId: this.getCurrentUserId(),
        color: EVENT_TYPE_COLORS[CalendarEventType.MAINTENANCE],
        backgroundColor: EVENT_TYPE_COLORS[CalendarEventType.MAINTENANCE],
        borderColor: EVENT_TYPE_COLORS[CalendarEventType.MAINTENANCE],
        textColor: '#ffffff',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '3',
        title: 'Team Meeting',
        start: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7, 9, 0),
        end: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7, 10, 30),
        eventType: CalendarEventType.MEETING,
        description: 'Weekly team meeting to discuss property updates',
        userId: this.getCurrentUserId(),
        color: EVENT_TYPE_COLORS[CalendarEventType.MEETING],
        backgroundColor: EVENT_TYPE_COLORS[CalendarEventType.MEETING],
        borderColor: EVENT_TYPE_COLORS[CalendarEventType.MEETING],
        textColor: '#ffffff',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    this.eventsSubject.next(sampleEvents);
    this.saveEventsToStorage(sampleEvents);
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  private getCurrentUserId(): number {
    // TODO: Get from auth service
    return 1;
  }
}