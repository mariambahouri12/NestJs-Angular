import { Component, signal, viewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-color-changer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Changeur de Couleur</h2>
      
      <!-- Template Driven Form avec #reference -->
      <div class="control-group">
        <input 
          #colorInput
          type="text" 
          [(ngModel)]="colorValue"
          placeholder="Entrez une couleur..."
          class="color-input"
        />
        
        <!-- Nouveau Control Flow -->
        @if (colorValue()) {
          <button (click)="resetColor()" class="reset-btn">
            Réinitialiser
          </button>
        }
      </div>

      <!-- Binding de style avec signal -->
      <div 
        #colorDisplay
        class="color-display"
        [style.backgroundColor]="colorValue() || defaultColor"
      >
        {{ getDisplayText() }}
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 400px;
      margin: 2rem auto;
      padding: 1rem;
      text-align: center;
    }
    
    .control-group {
      margin-bottom: 1rem;
    }
    
    .color-input {
      padding: 0.5rem;
      border: 2px solid #ccc;
      border-radius: 4px;
      margin-right: 0.5rem;
      width: 200px;
    }
    
    .reset-btn {
      padding: 0.5rem 1rem;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .color-display {
      height: 200px;
      border: 2px solid #333;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      transition: background-color 0.3s ease;
    }
  `]
})
export class ColorChangerComponent {
  // Signaux pour la reactivité
  colorValue = signal<string>('');
  
  // Références DOM avec viewChild
  colorInput = viewChild<ElementRef<HTMLInputElement>>('colorInput');
  colorDisplay = viewChild<ElementRef<HTMLDivElement>>('colorDisplay');
  
  // Valeur par défaut
  readonly defaultColor = '#f0f0f0';

  // Méthode pour réinitialiser
  resetColor(): void {
    this.colorValue.set('');
    
    // Accès à l'élément DOM via la référence
    if (this.colorInput()) {
      this.colorInput()!.nativeElement.focus();
    }
  }

  // Méthode pour le texte d'affichage
  getDisplayText(): string {
    return this.colorValue() ? `Couleur: ${this.colorValue()}` : 'Couleur par défaut';
  }
}