import { Component, Input, ContentChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  template: `
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h1 class="page-title">
            <mat-icon *ngIf="icon" class="title-icon">{{ icon }}</mat-icon>
            {{ title }}
          </h1>
          <p *ngIf="subtitle" class="page-subtitle">{{ subtitle }}</p>
        </div>
        <div class="header-actions" *ngIf="actionsTemplate">
          <ng-container *ngTemplateOutlet="actionsTemplate"></ng-container>
        </div>
      </div>
      <div class="header-filters" *ngIf="filtersTemplate">
        <ng-container *ngTemplateOutlet="filtersTemplate"></ng-container>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 24px;
      
      .header-content {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
        
        .header-text {
          .page-title {
            margin: 0 0 8px 0;
            font-size: 2rem;
            font-weight: 500;
            color: #1976d2;
            display: flex;
            align-items: center;
            gap: 12px;
            
            .title-icon {
              font-size: 2rem;
              width: 2rem;
              height: 2rem;
            }
          }
          
          .page-subtitle {
            margin: 0;
            color: #666;
            font-size: 1rem;
            line-height: 1.5;
          }
        }
        
        .header-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }
      }
      
      .header-filters {
        padding-top: 16px;
        border-top: 1px solid #e0e0e0;
      }
    }
    
    @media (max-width: 768px) {
      .page-header {
        .header-content {
          flex-direction: column;
          gap: 16px;
          align-items: stretch;
          
          .header-text {
            .page-title {
              font-size: 1.5rem;
              
              .title-icon {
                font-size: 1.5rem;
                width: 1.5rem;
                height: 1.5rem;
              }
            }
          }
          
          .header-actions {
            align-self: flex-start;
          }
        }
      }
    }
  `]
})
export class PageHeaderComponent {
  @Input() title: string = '';
  @Input() subtitle?: string;
  @Input() icon?: string;
  
  @ContentChild('actions') actionsTemplate?: TemplateRef<any>;
  @ContentChild('filters') filtersTemplate?: TemplateRef<any>;
}