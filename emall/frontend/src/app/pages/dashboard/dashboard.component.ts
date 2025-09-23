import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, NgForOf, NgIf } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { RoleCode } from '../../core/models/user.model';

interface FeatureCard {
  title: string;
  icon: string;
  description: string;
  link: string;
  roles: RoleCode[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, NgIf, NgForOf, MatCardModule, MatIconModule, MatButtonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly authService = inject(AuthService);

  readonly featureCards: FeatureCard[] = [
    {
      title: 'Manage Users',
      icon: 'group',
      description: 'Create and manage tenant and staff accounts.',
      link: '/users',
      roles: ['ADMIN']
    },
    {
      title: 'Organizations',
      icon: 'domain',
      description: 'Onboard new mall organizations and update profiles.',
      link: '/orgs',
      roles: ['ADMIN']
    }
  ];

  canAccess(card: FeatureCard): boolean {
    return card.roles.every(role => this.authService.hasRole(role));
  }
}
