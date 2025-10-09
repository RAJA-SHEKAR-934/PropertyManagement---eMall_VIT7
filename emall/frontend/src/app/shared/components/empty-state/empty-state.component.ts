import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  template: `
    <div class="empty-state">
      <div class="empty-state-icon">
        <mat-icon [style.font-size.px]="iconSize" [style.width.px]="iconSize" [style.height.px]="iconSize">
          {{ icon }}
        </mat-icon>
      </div>
      <h3 class="empty-state-title">{{ title }}</h3>
      <p class="empty-state-description">{{ description }}</p>
      <div class="empty-state-actions" *ngIf="actionLabel && actionHandler">
        <button mat-raised-button color="primary" (click)="actionHandler()">
          <mat-icon *ngIf="actionIcon">{{ actionIcon }}</mat-icon>
          {{ actionLabel }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 48px 24px;
      text-align: center;
      min-height: 300px;
      
      .empty-state-icon {
        margin-bottom: 24px;
        opacity: 0.6;
        
        mat-icon {
          color: #9e9e9e;
        }
      }
      
      .empty-state-title {
        margin: 0 0 12px 0;
        font-size: 1.5rem;
        font-weight: 500;
        color: #333;
      }
      
      .empty-state-description {
        margin: 0 0 32px 0;
        color: #666;
        font-size: 1rem;
        line-height: 1.5;
        max-width: 400px;
      }
      
      .empty-state-actions {
        button {
          mat-icon {
            margin-right: 8px;
          }
        }
      }
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon: string = 'inbox';
  @Input() iconSize: number = 64;
  @Input() title: string = 'No data available';
  @Input() description: string = 'There is no data to display at the moment.';
  @Input() actionLabel?: string;
  @Input() actionIcon?: string;
  @Input() actionHandler?: () => void;
}