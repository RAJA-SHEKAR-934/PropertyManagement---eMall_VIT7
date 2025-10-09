# eMall Property Management - Frontend Integration Guide

## Overview

This document describes the enhanced frontend integration for the eMall Property Management system, which includes new Calendar and Reports modules with advanced UI components and responsive design.

## New Features

### 1. Calendar Module
- **Location**: `src/app/pages/calendar/`
- **Features**:
  - Interactive calendar with FullCalendar integration
  - Event creation, editing, and deletion
  - Multiple calendar views (month, week, day)
  - Event filtering by type
  - Drag-and-drop event management
  - Responsive design for mobile devices

#### Calendar Event Types
- **Booking**: Property bookings and reservations
- **Maintenance**: Scheduled maintenance activities
- **Inspection**: Property inspections
- **Meeting**: Team meetings and appointments
- **Other**: General events

### 2. Reports Module
- **Location**: `src/app/pages/reports/`
- **Features**:
  - Analytics dashboard with Chart.js integration
  - Multiple report types (Occupancy, Revenue, Maintenance, User Activity)
  - Interactive charts and data visualization
  - Date range filtering
  - Export functionality
  - Real-time data updates

#### Report Types
- **Occupancy Report**: Space utilization and occupancy rates
- **Revenue Report**: Financial performance and revenue tracking
- **Maintenance Report**: Maintenance requests and completion rates
- **User Activity Report**: User engagement and system usage

### 3. Enhanced UI Components
- **Location**: `src/app/shared/components/`
- **Components**:
  - `LoadingSpinnerComponent`: Reusable loading indicators
  - `EmptyStateComponent`: Empty state displays
  - `PageHeaderComponent`: Consistent page headers
  - `ChartWrapperComponent`: Chart container with export functionality

## Technical Implementation

### Dependencies Added
```json
{
  "@fullcalendar/angular": "^6.1.10",
  "@fullcalendar/core": "^6.1.10",
  "@fullcalendar/daygrid": "^6.1.10",
  "@fullcalendar/timegrid": "^6.1.10",
  "@fullcalendar/interaction": "^6.1.10",
  "chart.js": "^4.4.1",
  "ng2-charts": "^5.0.4"
}
```

### Module Structure

#### Calendar Module
```
src/app/pages/calendar/
├── calendar.module.ts
├── calendar.component.ts/html/scss
├── calendar-event-dialog/
│   ├── calendar-event-dialog.component.ts/html/scss
├── models/
│   └── calendar-event.model.ts
└── services/
    └── calendar.service.ts
```

#### Reports Module
```
src/app/pages/reports/
├── reports.module.ts
├── reports.component.ts/html/scss
├── components/
│   ├── occupancy-report/
│   ├── revenue-report/
│   ├── maintenance-report/
│   └── user-activity-report/
├── models/
│   └── report.model.ts
└── services/
    └── report.service.ts
```

### Routing Configuration

The application uses lazy loading for the new modules:

```typescript
{
  path: 'calendar',
  loadChildren: () => import('./pages/calendar/calendar.module').then(m => m.CalendarModule)
},
{
  path: 'reports',
  loadChildren: () => import('./pages/reports/reports.module').then(m => m.ReportsModule),
  canActivate: [roleGuard],
  data: { roles: ['ADMIN', 'MARKETING_STAFF'] }
}
```

### Authentication Integration

Both modules are fully integrated with the existing authentication system:
- Calendar: Available to all authenticated users
- Reports: Restricted to ADMIN and MARKETING_STAFF roles
- All API calls include JWT tokens via HTTP interceptor

### Data Management

#### Mock Data Implementation
Both modules currently use mock data services that simulate API responses:
- Calendar events stored in localStorage
- Reports data generated dynamically
- Easy migration path to real API endpoints

#### Future API Integration
Services are designed for easy API integration:
```typescript
// Current mock implementation
getEvents(): Observable<CalendarEvent[]> {
  return of(this.mockEvents);
}

// Future API implementation
getEvents(): Observable<CalendarEvent[]> {
  return this.http.get<CalendarEvent[]>(`${this.apiUrl}/calendar/events`);
}
```

## Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Optimizations
- Collapsible navigation
- Touch-friendly calendar interactions
- Responsive chart layouts
- Optimized form layouts
- Accessible touch targets

### Accessibility Features
- ARIA labels and roles
- Keyboard navigation support
- Screen reader announcements
- High contrast support
- Focus management

## Styling and Theming

### Material Design Integration
- Custom Material theme overrides
- Consistent color palette
- Enhanced component styling
- Responsive utilities

### SCSS Architecture
```
src/app/shared/styles/
├── responsive-utilities.scss
├── material-theme-overrides.scss
└── snackbar-themes.scss
```

## Development Guidelines

### Code Organization
- Feature-based module structure
- Shared components in `src/app/shared/`
- Consistent naming conventions
- TypeScript strict mode enabled

### Testing Strategy
- Unit tests for components and services
- Integration tests for user workflows
- E2E tests for critical paths
- Accessibility testing

### Performance Considerations
- Lazy loading for modules
- OnPush change detection where applicable
- Optimized bundle sizes
- Efficient chart rendering

## Deployment

### Build Configuration
No additional build configuration required. The existing Angular build process handles all new dependencies.

### Environment Variables
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

## Usage Examples

### Creating a Calendar Event
```typescript
const eventRequest: CreateCalendarEventRequest = {
  title: 'Property Inspection',
  start: new Date(),
  eventType: CalendarEventType.INSPECTION,
  description: 'Monthly property inspection'
};

this.calendarService.createEvent(eventRequest).subscribe(event => {
  console.log('Event created:', event);
});
```

### Generating Reports
```typescript
const dateRange: ReportDateRange = {
  start: new Date('2024-01-01'),
  end: new Date('2024-12-31')
};

this.reportService.getOccupancyReport(dateRange).subscribe(report => {
  console.log('Occupancy report:', report);
});
```

## Troubleshooting

### Common Issues

1. **Calendar not displaying events**
   - Check localStorage for stored events
   - Verify date formats in mock data
   - Ensure FullCalendar plugins are loaded

2. **Charts not rendering**
   - Verify Chart.js and ng2-charts versions
   - Check canvas element availability
   - Ensure data format matches Chart.js requirements

3. **Responsive layout issues**
   - Check CSS grid/flexbox support
   - Verify viewport meta tag
   - Test on actual devices

### Debug Mode
Enable debug logging by setting:
```typescript
localStorage.setItem('debug', 'true');
```

## Future Enhancements

### Planned Features
- Real-time notifications
- Advanced filtering options
- Bulk operations
- Data export to multiple formats
- Integration with external calendar systems

### API Integration Roadmap
1. Calendar Events API
2. Reports Data API
3. Real-time WebSocket updates
4. File upload/attachment support

## Support

For technical support or questions about the frontend integration:
- Check the component documentation
- Review the TypeScript interfaces
- Test with mock data first
- Verify authentication and permissions

## Version History

- **v1.0.0**: Initial frontend integration
  - Calendar module with FullCalendar
  - Reports module with Chart.js
  - Enhanced UI components
  - Responsive design implementation
  - Mock data services