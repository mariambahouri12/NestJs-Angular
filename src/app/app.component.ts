import { Component, signal } from '@angular/core';
import { ColorChangerComponent } from './color-changer/color-changer.component';
import { BusinessCardComponent } from './business-card/business-card.component';
import { TtcCalculatorComponent } from './ttc-calculator/ttc-calculator.component';
import { CvComponent } from './cv/cv.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ColorChangerComponent, BusinessCardComponent, TtcCalculatorComponent, CvComponent],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>🔄 Angular TP - Exercices</h1>
        <nav class="nav-tabs">
          <button (click)="currentView.set('colors')" [class.active]="currentView() === 'colors'">
            🎨 Changeur de Couleurs
          </button>
          <button (click)="currentView.set('business-card')" [class.active]="currentView() === 'business-card'">
            🎴 Carte de Visite
          </button>
          <button (click)="currentView.set('ttc')" [class.active]="currentView() === 'ttc'">
            🧮 Calculateur TTC
          </button>
          <button (click)="currentView.set('cv')" [class.active]="currentView() === 'cv'">
            💼 Plateforme Recrutement
          </button>
        </nav>
      </header>
      
      <main class="app-main">
        @if (currentView() === 'colors') {
          <app-color-changer />
        } @else if (currentView() === 'business-card') {
          <app-business-card />
        } @else if (currentView() === 'ttc') {
          <app-ttc-calculator />
        } @else {
          <app-cv />
        }
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .app-header {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      color: white;
      text-align: center;
      padding: 1rem 2rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .nav-tabs {
      display: flex;
      gap: 0.5rem;
      justify-content: center;
      margin-top: 1rem;
      flex-wrap: wrap;
      
      button {
        background: rgba(255, 255, 255, 0.2);
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: white;
        padding: 0.6rem 1.2rem;
        border-radius: 25px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 0.9rem;
        white-space: nowrap;
        
        &:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        
        &.active {
          background: white;
          color: #667eea;
          font-weight: 600;
        }
      }
    }
    
    .app-main {
      padding: 2rem;
    }
  `]
})
export class AppComponent {
  currentView = signal<'colors' | 'business-card' | 'ttc' | 'cv'>('colors');
}