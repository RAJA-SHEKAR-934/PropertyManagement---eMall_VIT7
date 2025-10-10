import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { NgIf, NgClass, AsyncPipe, NgForOf } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AuthService } from './core/services/auth.service';
import { RoleCode } from './core/models/user.model';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';

interface NavLink {
  label: string;
  path: string;
  icon: string;
  roles?: RoleCode[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgIf,
    NgClass,
    AsyncPipe,
    NgForOf,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatSidenavModule,
    SidebarComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly router = inject(Router);
  readonly authService = inject(AuthService);

  readonly sidenavOpened = signal(true);

  readonly links: NavLink[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { label: 'Calendar', path: '/calendar', icon: 'event' },
    { label: 'Reports', path: '/reports', icon: 'analytics', roles: ['ADMIN', 'MARKETING_STAFF'] },
    { label: 'Users', path: '/users', icon: 'group', roles: ['ADMIN'] },
    { label: 'Organizations', path: '/orgs', icon: 'domain', roles: ['ADMIN'] }
  ];

  toggleSidenav(): void {
    this.sidenavOpened.update(value => !value);
  }

  closeSidenav(): void {
    // On mobile, close sidebar after navigation
    if (window.innerWidth < 1024) {
      this.sidenavOpened.set(false);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  canShow(link: NavLink): boolean {
    if (!link.roles) {
      return true;
    }
    return link.roles.some(role => this.authService.hasRole(role));
  }
}
