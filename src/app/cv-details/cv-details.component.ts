import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-cv-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cv-details">
      @if (selectedCv(); as cv) {
        <div class="details-card">
          <header class="details-header">
            <div class="status-badge">Sélectionné</div>
          </header>

          <div class="candidate-profile">
            <div class="profile-avatar">
              <img 
                [src]="cv.path" 
                [alt]="cv.firstname + ' ' + cv.name"
                class="profile-img"
                onerror="this.src='https://via.placeholder.com/120?text=' + this.alt"
              >
            </div>

            <div class="profile-info">
              <h1 class="profile-name">
                {{ cv.firstname }} {{ cv.name }}
              </h1>
              <p class="profile-title">{{ cv.job }}</p>
            </div>
          </div>

          <div class="details-grid">
            <div class="detail-item">
              <span class="detail-label"> CIN:</span>
              <span class="detail-value">{{ cv.cin }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label"> Âge:</span>
              <span class="detail-value">{{ cv.age }} ans</span>
            </div>

            <div class="detail-item">
              <span class="detail-label"> Poste:</span>
              <span class="detail-value">{{ cv.job }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label"> ID:</span>
              <span class="detail-value">{{ cv.id }}</span>
            </div>
          </div>

          <!-- SUPPRIMER LA SECTION DES BOUTONS -->
        </div>
      } 
    </div>
  `,
  styles: [`
    .cv-details {
      background: white;
      height: 100%;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    }

    .details-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 1.5rem;
    }

    .details-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e2e8f0;

      h2 {
        margin: 0;
        color: #1f2937;
        font-size: 1.5rem;
      }

      .status-badge {
        background: #10b981;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.875rem;
        font-weight: 600;
      }
    }

    .candidate-profile {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: #f8fafc;
      border-radius: 12px;
    }

    .profile-avatar {
      flex-shrink: 0;
      
      .profile-img {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid #3b82f6;
      }
    }

    .profile-info {
      flex: 1;

      .profile-name {
        margin: 0 0 0.5rem 0;
        font-size: 1.5rem;
        font-weight: 700;
        color: #1f2937;
      }

      .profile-title {
        margin: 0;
        color: #6b7280;
        font-size: 1.1rem;
      }
    }

    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #f8fafc;
      border-radius: 8px;
      border-left: 4px solid #3b82f6;

      .detail-label {
        font-weight: 600;
        color: #374151;
      }

      .detail-value {
        font-weight: 600;
        color: #1f2937;
        font-family: 'Courier New', monospace;
      }
    }

    /* SUPPRIMER LA SECTION .actions-section */

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: #6b7280;

      .empty-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
      }

      h3 {
        margin: 0 0 0.5rem 0;
        font-size: 1.5rem;
        color: #374151;
      }

      p {
        margin: 0;
        font-size: 1rem;
      }
    }
  `]
})
export class CvDetailsComponent {
  private cvService = inject(CvService);
  
  // Signal du service
  selectedCv = this.cvService.selectedCv;
}