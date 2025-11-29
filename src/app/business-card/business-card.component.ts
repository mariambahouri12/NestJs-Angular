import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusinessCardService } from '../services/business-card.service';
import { WebsitePipe } from '../pipes/website.pipe';

@Component({
  selector: 'app-business-card',
  standalone: true,
  imports: [CommonModule, FormsModule, WebsitePipe],
  template: `
    <div class="business-card-app">
      <!-- Header -->
      <header class="app-header">
        <h1>🎴 Générateur de Carte de Visite</h1>
        <p>Créez et prévisualisez votre carte de visite en temps réel</p>
      </header>

      <div class="container">
        <!-- Section Formulaire -->
        <section class="form-section">
          <h2>📝 Informations Personnelles</h2>
          
          <form class="card-form" #cardForm="ngForm">
            <div class="form-grid">
              <div class="form-group">
                <label for="fullName">Nom Complet</label>
                <input
                  id="fullName"
                  type="text"
                  [(ngModel)]="formData.fullName"
                  name="fullName"
                  (input)="onFieldChange()"
                  placeholder="John Doe"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="title">Poste</label>
                <input
                  id="title"
                  type="text"
                  [(ngModel)]="formData.title"
                  name="title"
                  (input)="onFieldChange()"
                  placeholder="Développeur Full Stack"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="company">Entreprise</label>
                <input
                  id="company"
                  type="text"
                  [(ngModel)]="formData.company"
                  name="company"
                  (input)="onFieldChange()"
                  placeholder="Tech Corp"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input
                  id="email"
                  type="email"
                  [(ngModel)]="formData.email"
                  name="email"
                  (input)="onFieldChange()"
                  placeholder="john@example.com"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="phone">Téléphone</label>
                <input
                  id="phone"
                  type="tel"
                  [(ngModel)]="formData.phone"
                  name="phone"
                  (input)="onFieldChange()"
                  placeholder="+33 1 23 45 67 89"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="address">Adresse</label>
                <input
                  id="address"
                  type="text"
                  [(ngModel)]="formData.address"
                  name="address"
                  (input)="onFieldChange()"
                  placeholder="Paris, France"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="website">Site Web</label>
                <input
                  id="website"
                  type="url"
                  [(ngModel)]="formData.website"
                  name="website"
                  (input)="onFieldChange()"
                  placeholder="www.example.com"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="color">Couleur du Thème</label>
                <div class="color-picker">
                  <input
                    id="color"
                    type="color"
                    [(ngModel)]="formData.color"
                    name="color"
                    (input)="onFieldChange()"
                    class="color-input"
                  >
                  <span class="color-value">{{ formData.color }}</span>
                </div>
              </div>
            </div>

            <!-- Actions -->
            <div class="form-actions">
              <button
                type="button"
                (click)="resetForm()"
                class="btn btn-secondary"
                [disabled]="isDefaultCard()"
              >
                🔄 Réinitialiser
              </button>

              <button
                type="button"
                (click)="exportCard()"
                class="btn btn-primary"
              >
                💾 Exporter
              </button>
            </div>
          </form>
        </section>

        <!-- Section Prévisualisation -->
        <section class="preview-section">
          <h2>👁️ Prévisualisation</h2>
          
          <!-- Carte de visite animée -->
          <div class="card-container" [style.--theme-color]="currentCard().color">
            <div class="card" [class.flipped]="isFlipped()">
              <!-- Face avant -->
              <div class="card-face card-front">
                <div class="card-header">
                  <h3 class="company-name">{{ currentCard().company }}</h3>
                  <div class="decorative-line"></div>
                </div>
                
                <div class="card-body">
                  <h2 class="person-name">{{ currentCard().fullName }}</h2>
                  <p class="person-title">{{ currentCard().title }}</p>
                  
                  <div class="contact-info">
                    <div class="contact-item">
                      <span class="icon">📧</span>
                      <span class="text">{{ currentCard().email }}</span>
                    </div>
                    <div class="contact-item">
                      <span class="icon">📱</span>
                      <span class="text">{{ currentCard().phone }}</span>
                    </div>
                  </div>
                </div>
                
                <div class="card-footer">
                  <button class="flip-btn" (click)="flipCard()">
                    ℹ️ Voir au dos
                  </button>
                </div>
              </div>

              <!-- Face arrière -->
              <div class="card-face card-back">
                <div class="back-header">
                  <h3>Coordonnées</h3>
                </div>
                
                <div class="back-content">
                  <div class="back-item">
                    <strong>Adresse:</strong>
                    <span>{{ currentCard().address }}</span>
                  </div>
                  <div class="back-item">
                    <strong>Site web:</strong>
                    <span>{{ currentCard().website | website }}</span>
                  </div>
                  <div class="back-item">
                    <strong>Email:</strong>
                    <span>{{ currentCard().email }}</span>
                  </div>
                  <div class="back-item">
                    <strong>Téléphone:</strong>
                    <span>{{ currentCard().phone }}</span>
                  </div>
                </div>
                
                <div class="card-footer">
                  <button class="flip-btn" (click)="flipCard()">
                    ↩️ Retour devant
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Contrôles de la carte -->
          <div class="card-controls">
            <button
              (click)="flipCard()"
              class="btn btn-outline"
            >
              {{ isFlipped() ? '↩️ Face Avant' : 'ℹ️ Face Arrière' }}
            </button>
            
            <button
              (click)="rotateCard()"
              class="btn btn-outline"
            >
              🔄 Rotation 3D
            </button>
          </div>

          <!-- Historique -->
          @if (cardHistory().length > 0) {
            <div class="history-section">
              <h3>📜 Historique</h3>
              <div class="history-grid">
                @for (card of cardHistory(); track card; let i = $index) {
                  <div
                    class="history-item"
                    (click)="loadFromHistory(card)"
                    [style.backgroundColor]="card.color + '20'"
                  >
                    <span class="history-name">{{ card.fullName }}</span>
                    <span class="history-company">{{ card.company }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </section>
      </div>
    </div>
  `,
  styles: [`
    .business-card-app {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem 1rem;
    }

    .app-header {
      text-align: center;
      color: white;
      margin-bottom: 2rem;
      
      h1 {
        margin: 0 0 0.5rem 0;
        font-size: 2.5rem;
      }
      
      p {
        margin: 0;
        opacity: 0.9;
        font-size: 1.1rem;
      }
    }

    .container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    .form-section, .preview-section {
      background: white;
      border-radius: 20px;
      padding: 2rem;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }

    h2 {
      color: #333;
      margin-bottom: 1.5rem;
      border-bottom: 3px solid var(--theme-color, #667eea);
      padding-bottom: 0.5rem;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #555;
    }

    .form-input {
      padding: 0.75rem;
      border: 2px solid #e1e5e9;
      border-radius: 10px;
      font-size: 1rem;
      transition: all 0.3s ease;
      
      &:focus {
        outline: none;
        border-color: var(--theme-color, #667eea);
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
      }
    }

    .color-picker {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .color-input {
      width: 60px;
      height: 40px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }

    .color-value {
      font-family: 'Courier New', monospace;
      font-size: 0.9rem;
      color: #666;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
      justify-content: center;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      
      &:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.2);
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }

    .btn-primary {
      background: var(--theme-color, #667eea);
      color: white;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .btn-outline {
      background: transparent;
      border: 2px solid var(--theme-color, #667eea);
      color: var(--theme-color, #667eea);
    }

    /* Carte de visite */
    .card-container {
      --theme-color: #667eea;
      perspective: 1000px;
      margin-bottom: 2rem;
    }

    .card {
      position: relative;
      width: 350px;
      height: 200px;
      transform-style: preserve-3d;
      transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      margin: 0 auto;
      
      &.flipped {
        transform: rotateY(180deg);
      }
    }

    .card-face {
      position: absolute;
      width: 100%;
      height: 100%;
      backface-visibility: hidden;
      border-radius: 20px;
      padding: 1.5rem;
      box-shadow: 0 15px 35px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
    }

    .card-front {
      background: linear-gradient(135deg, var(--theme-color) 0%, #764ba2 100%);
      color: white;
    }

    .card-back {
      background: white;
      color: #333;
      transform: rotateY(180deg);
      border: 3px solid var(--theme-color);
    }

    .card-header {
      margin-bottom: 1rem;
      
      .company-name {
        margin: 0;
        font-size: 1.2rem;
        font-weight: 600;
      }
      
      .decorative-line {
        height: 3px;
        background: rgba(255,255,255,0.5);
        border-radius: 2px;
        margin-top: 0.5rem;
      }
    }

    .card-body {
      flex: 1;
      
      .person-name {
        margin: 0 0 0.25rem 0;
        font-size: 1.4rem;
        font-weight: 700;
      }
      
      .person-title {
        margin: 0 0 1rem 0;
        opacity: 0.9;
        font-size: 0.9rem;
      }
    }

    .contact-info {
      .contact-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.25rem;
        font-size: 0.8rem;
        
        .icon {
          font-size: 0.7rem;
        }
      }
    }

    .back-header h3 {
      margin: 0 0 1rem 0;
      color: var(--theme-color);
      border-bottom: 2px solid var(--theme-color);
      padding-bottom: 0.5rem;
    }

    .back-content {
      flex: 1;
      
      .back-item {
        display: flex;
        justify-content: between;
        margin-bottom: 0.5rem;
        font-size: 0.8rem;
        
        strong {
          min-width: 80px;
          color: var(--theme-color);
        }
      }
    }

    .card-footer {
      margin-top: auto;
    }

    .flip-btn {
      background: rgba(255,255,255,0.2);
      border: 1px solid rgba(255,255,255,0.3);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      cursor: pointer;
      font-size: 0.7rem;
      transition: all 0.3s ease;
      
      &:hover {
        background: rgba(255,255,255,0.3);
      }
    }

    .card-back .flip-btn {
      background: var(--theme-color);
      color: white;
      border: none;
      
      &:hover {
        background: var(--theme-color);
        opacity: 0.9;
      }
    }

    .card-controls {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 2rem;
    }

    .history-section {
      margin-top: 2rem;
      
      h3 {
        margin-bottom: 1rem;
      }
    }

    .history-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.5rem;
    }

    .history-item {
      padding: 0.75rem;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 2px solid transparent;
      
      &:hover {
        transform: translateY(-2px);
        border-color: var(--theme-color);
      }
      
      .history-name {
        display: block;
        font-weight: 600;
        font-size: 0.9rem;
      }
      
      .history-company {
        display: block;
        font-size: 0.8rem;
        opacity: 0.7;
      }
    }

    @media (max-width: 968px) {
      .container {
        grid-template-columns: 1fr;
      }
      
      .form-grid {
        grid-template-columns: 1fr;
      }
      
      .card {
        width: 300px;
        height: 180px;
      }
    }
  `]
})
export class BusinessCardComponent {
  private cardService = inject(BusinessCardService);
  
  // Signaux
  currentCard = this.cardService.currentCard;
  cardHistory = this.cardService.cardHistory;
  isFlipped = signal(false);
  isRotated = signal(false);

  // Données du formulaire
  formData = {...this.currentCard()};

  // Signaux calculés
  isDefaultCard = computed(() => 
    JSON.stringify(this.formData) === JSON.stringify(this.currentCard())
  );

  // Méthodes
  onFieldChange(): void {
    this.cardService.updateCard(this.formData);
  }

  resetForm(): void {
    this.cardService.resetCard();
    this.formData = {...this.currentCard()};
  }

  flipCard(): void {
    this.isFlipped.update(flipped => !flipped);
  }

  rotateCard(): void {
    this.isRotated.update(rotated => !rotated);
  }

  loadFromHistory(card: any): void {
    this.formData = {...card};
    this.cardService.updateCard(card);
  }

  exportCard(): void {
    const data = this.cardService.exportCard();
    console.log('Carte exportée:', data);
    alert('Carte exportée dans la console !');
  }
}