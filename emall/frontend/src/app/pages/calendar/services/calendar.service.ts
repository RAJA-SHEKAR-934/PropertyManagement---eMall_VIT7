import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map, catchError } from 'rxjs/operators';
import { CalendarEvent, CalendarEventType, CreateCalendarEventRequest, UpdateCalendarEventRequest, CalendarEventFilter, EVENT_TYPE_COLORS } from '../models/calendar-event.model';
import { BookingApiService } from '../../../core/services/booking-api.service';
import { AuthService } from '../../../core/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class CalendarService {
  private readonly STORAGE_KEY = 'emall_calendar_events';
  private readonly bookingApi = inject(BookingApiService);
  private readonly authService = inject(AuthService);
  private eventsSubject = new BehaviorSubject<CalendarEvent[]>([]);
  public events$ = this.eventsSubject.asObservable();

  constructor() {
    this.loadEventsFromBackend();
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
    // Bookings should be created through the Bookings page
    // Calendar is now read-only for viewing bookings
    console.warn('To create bookings, please use the Bookings page');
    return of({} as CalendarEvent).pipe(delay(200));
  }

  updateEvent(request: UpdateCalendarEventRequest): Observable<CalendarEvent> {
    // Bookings should be updated through the Bookings page
    // Calendar is now read-only for viewing bookings
    console.warn('To update bookings, please use the Bookings page');
    return of({} as CalendarEvent).pipe(delay(200));
  }

  deleteEvent(id: string): Observable<boolean> {
    // Bookings should be deleted through the Bookings page
    // Calendar is now read-only for viewing bookings
    console.warn('To delete bookings, please use the Bookings page');
    return of(false).pipe(delay(200));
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

  private loadEventsFromBackend(): void {
    this.bookingApi.getAllBookings().pipe(
      map(response => {
        // Transform bookings into calendar events
        return response.data.map(booking => ({
          id: booking.id.toString(),
          title: `${booking.businessSpaceName} - ${booking.userName}`,
          start: new Date(booking.startDate),
          end: new Date(booking.endDate),
          allDay: true,
          description: `Booking for ${booking.businessSpaceName}\nStatus: ${booking.status}\nAmount: $${booking.totalAmount || 0}`,
          spaceId: booking.businessSpaceId,
          userId: booking.userId,
          eventType: CalendarEventType.BOOKING,
          color: this.getBookingColor(booking.status),
          backgroundColor: this.getBookingColor(booking.status),
          borderColor: this.getBookingColor(booking.status),
          textColor: '#ffffff',
          createdAt: new Date(),
          updatedAt: new Date()
        } as CalendarEvent));
      }),
      catchError(error => {
        console.error('Error loading bookings from backend:', error);
        return of([]);
      })
    ).subscribe(events => {
      this.eventsSubject.next(events);
    });
  }

  private getBookingColor(status: string): string {
    const colors: Record<string, string> = {
      'CONFIRMED': '#2196F3', // Blue
      'COMPLETED': '#4CAF50', // Green
      'CANCELLED': '#F44336', // Red
      'DRAFT': '#9E9E9E'      // Gray
    };
    return colors[status] || '#2196F3';
  }


  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  private getCurrentUserId(): number {
    // TODO: Get from auth service
    return 1;
  }
}