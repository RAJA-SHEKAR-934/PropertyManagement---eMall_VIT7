export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end?: Date;
  allDay?: boolean;
  description?: string;
  spaceId?: number;
  userId: number;
  eventType: CalendarEventType;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export enum CalendarEventType {
  BOOKING = 'booking',
  MAINTENANCE = 'maintenance',
  INSPECTION = 'inspection',
  MEETING = 'meeting',
  OTHER = 'other'
}

export interface CreateCalendarEventRequest {
  title: string;
  start: Date;
  end?: Date;
  allDay?: boolean;
  description?: string;
  spaceId?: number;
  eventType: CalendarEventType;
}

export interface UpdateCalendarEventRequest extends CreateCalendarEventRequest {
  id: string;
}

export interface CalendarEventFilter {
  eventType?: CalendarEventType;
  spaceId?: number;
  userId?: number;
  startDate?: Date;
  endDate?: Date;
}

export const EVENT_TYPE_COLORS: Record<CalendarEventType, string> = {
  [CalendarEventType.BOOKING]: '#2196F3',
  [CalendarEventType.MAINTENANCE]: '#FF9800',
  [CalendarEventType.INSPECTION]: '#4CAF50',
  [CalendarEventType.MEETING]: '#9C27B0',
  [CalendarEventType.OTHER]: '#607D8B'
};

export const EVENT_TYPE_LABELS: Record<CalendarEventType, string> = {
  [CalendarEventType.BOOKING]: 'Booking',
  [CalendarEventType.MAINTENANCE]: 'Maintenance',
  [CalendarEventType.INSPECTION]: 'Inspection',
  [CalendarEventType.MEETING]: 'Meeting',
  [CalendarEventType.OTHER]: 'Other'
};