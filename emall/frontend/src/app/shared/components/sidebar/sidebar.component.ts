import { Component, inject, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { NgForOf, NgIf, AsyncPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../core/services/auth.service';
import { RoleCode } from '../../../core/models/user.model';

interface NavLink {
  label: string;
  path: string;
  icon: string;
  roles?: RoleCode[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    NgForOf,
    NgIf,
    AsyncPipe,
    MatListModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Output() closeSidebar = new EventEmitter<void>();

  private readonly router = inject(Router);
  readonly authService = inject(AuthService);

  readonly navLinks: NavLink[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { label: 'Spaces', path: '/spaces', icon: 'meeting_room', roles: ['ADMIN', 'MARKETING_STAFF'] },
    { label: 'Bookings', path: '/bookings', icon: 'event_available' },
    { label: 'Complaints', path: '/complaints', icon: 'report_problem' },
    { label: 'Calendar', path: '/calendar', icon: 'event' },
    { label: 'Reports', path: '/reports', icon: 'analytics', roles: ['ADMIN', 'MARKETING_STAFF'] },
    { label: 'Users', path: '/users', icon: 'group', roles: ['ADMIN'] },
    { label: 'Organizations', path: '/orgs', icon: 'domain', roles: ['ADMIN'] }
  ];

  canShow(link: NavLink): boolean {
    if (!link.roles) {
      return true;
    }
    return link.roles.some(role => this.authService.hasRole(role));
  }

  onNavigate(): void {
    this.closeSidebar.emit();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.closeSidebar.emit();
  }
}
