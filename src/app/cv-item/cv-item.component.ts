import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CV } from '../models/cv.model';

@Component({
  selector: 'app-cv-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="cv-item" 
      [class.selected]="isSelected()"
      (click)="onClick()"
    >
      <div class="item-avatar">
        <img 
          [src]="cv().path" 
          [alt]="cv().firstname + ' ' + cv().name"
          class="avatar-img"
          onerror="this.src='https://via.placeholder.com/50?text=' + this.alt"
        >
      </div>

      <div class="item-content">
        <h3 class="candidate-name">
          {{ cv().firstname }} {{ cv().name }}
        </h3>
        <p class="candidate-job">{{ cv().job }}</p>
        <div class="candidate-meta">
          <span class="meta-item"> {{ cv().age }} ans</span>
          <span class="meta-item"> {{ cv().cin }}</span>
        </div>
      </div>

      <div class="item-indicator">
        <div class="indicator" [class.active]="isSelected()"></div>
      </div>
    </div>
  `,
  styles: [`
    .cv-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      background: white;

      &:hover {
        border-color: #3b82f6;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(59, 130, 246, 0.1);
      }

      &.selected {
        border-color: #3b82f6;
        background: #eff6ff;
        transform: translateY(-1px);
        box-shadow: 0 5px 15px rgba(59, 130, 246, 0.2);
      }
    }

    .item-avatar {
      flex-shrink: 0;
      
      .avatar-img {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid #e5e7eb;
      }
    }

    .item-content {
      flex: 1;
      min-width: 0;

      .candidate-name {
        margin: 0 0 0.25rem 0;
        font-size: 1.1rem;
        font-weight: 600;
        color: #1f2937;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .candidate-job {
        margin: 0 0 0.5rem 0;
        color: #6b7280;
        font-size: 0.9rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .candidate-meta {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;

        .meta-item {
          font-size: 0.8rem;
          color: #9ca3af;
          background: #f9fafb;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
        }
      }
    }

    .item-indicator {
      flex-shrink: 0;
      
      .indicator {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #d1d5db;
        transition: all 0.3s ease;

        &.active {
          background: #10b981;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2);
        }
      }
    }
  `]
})
export class CvItemComponent {
  // Inputs avec les nouvelles API
  cv = input.required<CV>();
  isSelected = input<boolean>(false);

  // Output
  select = output<CV>();

  onClick(): void {
    this.select.emit(this.cv());
  }
}