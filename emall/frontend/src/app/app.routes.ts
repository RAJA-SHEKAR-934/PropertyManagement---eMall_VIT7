import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsersComponent } from './pages/users/users.component';
import { OrgsComponent } from './pages/orgs/orgs.component';
import { SpacesComponent } from './pages/spaces/spaces.component';
import { BookingsComponent } from './pages/bookings/bookings.component';
import { ComplaintsComponent } from './pages/complaints/complaints.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'signup',
    component: SignupComponent
  },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardComponent },
      {
        path: 'users',
        component: UsersComponent,
        canActivate: [roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'orgs',
        component: OrgsComponent,
        canActivate: [roleGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'spaces',
        component: SpacesComponent,
        canActivate: [roleGuard],
        data: { roles: ['ADMIN', 'MARKETING_STAFF'] }
      },
      {
        path: 'bookings',
        component: BookingsComponent
      },
      {
        path: 'complaints',
        component: ComplaintsComponent
      },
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
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
