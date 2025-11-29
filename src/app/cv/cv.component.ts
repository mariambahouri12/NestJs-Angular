import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvListComponent } from '../cv-list/cv-list.component';
import { CvDetailsComponent } from '../cv-details/cv-details.component';

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [CommonModule, CvListComponent, CvDetailsComponent],
  template: `
    <div class="cv-platform">
      <header class="platform-header">
        <h1> Plateforme de Recrutement</h1>
        <p>Gérez vos candidats et consultez leurs CVs</p>
      </header>

      <div class="platform-container">
        <!-- Liste des CVs -->
        <section class="list-section">
          <app-cv-list />
        </section>

        <!-- Détails du CV sélectionné -->
        <section class="details-section">
          <app-cv-details />
        </section>
      </div>
    </div>
  `,
  styles: [`
    .cv-platform {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem 1rem;
    }

    .platform-header {
      text-align: center;
      color: white;
      margin-bottom: 2rem;

      h1 {
        margin: 0 0 0.5rem 0;
        font-size: 2.5rem;
        font-weight: 700;
      }

      p {
        margin: 0;
        opacity: 0.9;
        font-size: 1.1rem;
      }
    }

    .platform-container {
      display: grid;
      grid-template-columns: 400px 1fr;
      gap: 0; /* SUPPRIMER l'espace entre les deux divs */
      max-width: 1400px;
      margin: 0 auto;
      height: 700px;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0,0,0,0.2);
    }

    .list-section, .details-section {
      height: 100%;
    }

    @media (max-width: 968px) {
      .platform-container {
        grid-template-columns: 1fr;
        height: auto;
      }
      
      .list-section {
        height: 500px;
      }
    }
  `]
})
export class CvComponent {}