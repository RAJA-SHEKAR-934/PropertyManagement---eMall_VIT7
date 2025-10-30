# eMall Property Management - Frontend

This is the Angular frontend application for the eMall Property Management system, featuring an enhanced UI with Calendar and Reports modules.

## Features

- **Calendar Management**: Interactive calendar with event creation, editing, and filtering
- **Analytics Dashboard**: Comprehensive reports with charts and data visualization
- **Responsive Design**: Mobile-first design with Material Design components
- **Authentication**: JWT-based authentication with role-based access control
- **Real-time Updates**: Mock data services with localStorage persistence

## Technology Stack

- **Angular 17**: Modern Angular framework with standalone components
- **Angular Material**: UI component library
- **FullCalendar**: Interactive calendar component
- **Chart.js**: Data visualization and charting
- **Bootstrap**: CSS framework for responsive design
- **TypeScript**: Type-safe JavaScript development

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.17.

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 17+

### Installation
```bash
npm install
```

### Development server
```bash
ng serve
```
Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Default Login Credentials
- **Admin**: admin@emall.local / password123
- **Staff**: staff@emall.com / password123
- **Owner**: owner@emall.com / password123

## Project Structure

```
src/
├── app/
│   ├── core/                 # Core services, guards, interceptors
│   ├── shared/               # Shared components and utilities
│   ├── pages/
│   │   ├── calendar/         # Calendar module
│   │   ├── reports/          # Reports and analytics module
│   │   ├── dashboard/        # Main dashboard
│   │   ├── users/            # User management
│   │   └── orgs/             # Organization management
│   └── app.routes.ts         # Application routing
├── assets/                   # Static assets
└── environments/             # Environment configurations
```

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Available Routes

- `/dashboard` - Main dashboard (all users)
- `/calendar` - Calendar and event management (all users)
- `/reports` - Analytics and reports (Admin, Marketing Staff)
- `/users` - User management (Admin only)
- `/orgs` - Organization management (Admin only)

## Key Features

### Calendar Module
- Interactive calendar with multiple views (month, week, day)
- Event creation, editing, and deletion
- Event filtering by type (Booking, Maintenance, Inspection, Meeting)
- Drag-and-drop event management
- Responsive mobile interface

### Reports Module
- **Occupancy Reports**: Space utilization analytics
- **Revenue Reports**: Financial performance tracking
- **Maintenance Reports**: Maintenance request analytics
- **User Activity Reports**: System usage statistics
- Interactive charts with export functionality
- Date range filtering

### Enhanced UI Components
- Loading spinners and empty states
- Responsive page headers
- Chart wrapper components with export
- Material Design theme customizations
- Accessibility features

## Development Guidelines

### Adding New Features
1. Create feature modules in `src/app/pages/`
2. Use shared components from `src/app/shared/`
3. Follow Angular style guide conventions
4. Implement responsive design patterns

### Mock Data
The application uses mock data services for development:
- Calendar events stored in localStorage
- Reports data generated dynamically
- Easy migration path to real APIs

### Styling
- Use Angular Material components
- Follow responsive design patterns
- Utilize shared SCSS utilities
- Maintain consistent theming

## Deployment

### Production Build
```bash
ng build --configuration production
```

### Environment Configuration
Update `src/environments/environment.ts` for different environments:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

## Documentation

- [Frontend Integration Guide](./FRONTEND_INTEGRATION_GUIDE.md) - Detailed technical documentation
- [Angular CLI Overview](https://angular.io/cli) - Angular CLI reference

## Support

For development support:
1. Check the integration guide for detailed documentation
2. Review component interfaces and models
3. Test with mock data services first
4. Verify authentication and role permissions
