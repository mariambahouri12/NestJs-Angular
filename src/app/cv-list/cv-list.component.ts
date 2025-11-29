import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvService } from '../services/cv.service';
import { CvItemComponent } from '../cv-item/cv-item.component';

@Component({
  selector: 'app-cv-list',
  standalone: true,
  imports: [CommonModule, CvItemComponent],
  template: `
    <div class="cv-list">
      <header class="list-header">
        <span class="count-badge">{{ cvs().length }} candidats</span>
      </header>

      <div class="list-container">
        @for (cv of cvs(); track cv.id) {
          <app-cv-item 
            [cv]="cv" 
            [isSelected]="selectedCv()?.id === cv.id"
            (select)="onSelectCv(cv)"
          />
        } @empty {
          <div class="empty-state">
            <p> Aucun CV disponible</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .cv-list {
      background: white;
      padding: 1.5rem;
      height: 100%;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    }

    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e2e8f0;

      h2 {
        margin: 0;
        color: #1f2937;
        font-size: 1.5rem;
      }

      .count-badge {
        background: #3b82f6;
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        font-size: 0.875rem;
        font-weight: 600;
      }
    }

    .list-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-height: 600px;
      overflow-y: auto;
    }

    .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      color: #6b7280;

      p {
        margin: 0;
        font-size: 1.1rem;
      }
    }
  `]
})
export class CvListComponent {
  private cvService = inject(CvService);

  // Signaux du service
  cvs = this.cvService.cvs;
  selectedCv = this.cvService.selectedCv;

  onSelectCv(cv: any): void {
    this.cvService.selectCv(cv);
  }
}