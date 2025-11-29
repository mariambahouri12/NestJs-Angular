import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PriceCalculatorService } from '../services/price-calculator.service';
import { CurrencyFormatPipe } from '../pipes/currency-format.pipe';

@Component({
  selector: 'app-ttc-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyFormatPipe],
  template: `
    <div class="ttc-calculator">
      <div class="calculator-card">
        <h1>🧮 Calculateur TTC</h1>
        
        <!-- Section de saisie -->
        <div class="input-section">
          <div class="input-group">
            <label>Prix unitaire HT</label>
            <input
              type="number"
              min="0"
              step="0.01"
              [(ngModel)]="unitPriceInput"
              (input)="onUnitPriceChange()"
              placeholder="0.00"
              class="form-input"
            >
          </div>

          <div class="input-group">
            <label>Quantité</label>
            <input
              type="number"
              min="0"
              [(ngModel)]="quantityInput"
              (input)="onQuantityChange()"
              placeholder="1"
              class="form-input"
              [class.has-discount]="hasDiscount()"
            >
          </div>

          <div class="input-group">
            <label>TVA (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              [(ngModel)]="tvaRateInput"
              (input)="onTvaRateChange()"
              placeholder="18"
              class="form-input"
            >
          </div>
        </div>

        <!-- Section résultats (apparaît seulement après saisie) -->
        @if (hasData()) {
          <div class="results-section">
            <!-- Une seule ligne : Prix unitaire, Total TTC, Discount -->
            <div class="results-row">
              <div class="result-item price-unit">
                <div class="result-label">Prix unitaire</div>
                <div class="result-value">{{ calculation().unitPrice | currencyFormat }}</div>
              </div>
              
              <div class="result-item total-ttc">
                <div class="result-label">Total TTC</div>
                <div class="result-value">{{ calculation().totalTTC | currencyFormat }}</div>
              </div>
              
              @if (hasDiscount()) {
                <div class="result-item discount">
                  <div class="result-label">Discount</div>
                  <div class="result-value">-{{ calculation().discountAmount | currencyFormat }}</div>
                  <div class="discount-rate">({{ calculation().discountRate }}%)</div>
                </div>
              } @else {
                <div class="result-item no-discount">
                  <div class="result-label">Discount</div>
                  <div class="result-value">0%</div>
                </div>
              }
            </div>
          </div>
        } @else {
          <div class="empty-state">
            <p>💡 Remplissez les champs pour voir les calculs</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .ttc-calculator {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 80vh;
      padding: 2rem;
    }

    .calculator-card {
      background: white;
      border-radius: 15px;
      padding: 2rem;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 800px;
    }

    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 2rem;
      font-size: 2rem;
    }

    .input-section {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .input-group {
      display: flex;
      flex-direction: column;
    }

    label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #555;
      font-size: 0.9rem;
    }

    .form-input {
      padding: 0.75rem;
      border: 2px solid #e1e5e9;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.3s ease;
      
      &:focus {
        outline: none;
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }
      
      &.has-discount {
        border-color: #f59e0b;
        background: #fffbeb;
      }
    }

    .results-section {
      background: #f8fafc;
      border-radius: 10px;
      padding: 1.5rem;
    }

    .results-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }

    .result-item {
      text-align: center;
      padding: 1.5rem 1rem;
      border-radius: 8px;
      border: 2px solid;
      
      &.price-unit {
        background: #dbeafe; /* Bleu clair */
        border-color: #3b82f6;
        color: #1e40af;
      }
      
      &.total-ttc {
        background: #dcfce7; /* Vert clair */
        border-color: #10b981;
        color: #047857;
      }
      
      &.discount {
        background: #fecaca; /* Rouge clair */
        border-color: #ef4444;
        color: #dc2626;
      }
      
      &.no-discount {
        background: #f3f4f6; /* Gris clair */
        border-color: #d1d5db;
        color: #6b7280;
      }
    }

    .result-label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
    }

    .result-value {
      font-size: 1.3rem;
      font-weight: 700;
      font-family: 'Courier New', monospace;
    }

    .discount-rate {
      font-size: 0.8rem;
      margin-top: 0.25rem;
      font-weight: 600;
    }

    .empty-state {
      text-align: center;
      padding: 2rem;
      color: #6b7280;
      background: #f8fafc;
      border-radius: 10px;
      
      p {
        margin: 0;
        font-size: 1.1rem;
      }
    }

    @media (max-width: 768px) {
      .input-section, .results-row {
        grid-template-columns: 1fr;
      }
      
      .calculator-card {
        padding: 1.5rem;
      }
    }
  `]
})
export class TtcCalculatorComponent {
  private priceService = inject(PriceCalculatorService);
  
  // Données d'entrée pour le two-way binding
  quantityInput = this.priceService.quantity();
  unitPriceInput = this.priceService.unitPrice();
  tvaRateInput = this.priceService.tvaRate();

  // Signaux du service
  calculation = this.priceService.calculation;
  discountRate = this.priceService.discountRate;

  // Signaux calculés - CORRECTION ICI
  hasDiscount = computed(() => this.discountRate() > 0);
  hasData = computed(() => 
    this.unitPriceInput > 0 || 
    this.quantityInput > 0 || 
    this.tvaRateInput !== 18
  );

  // Méthodes
  onQuantityChange(): void {
    this.priceService.updateQuantity(Number(this.quantityInput) || 0);
  }

  onUnitPriceChange(): void {
    this.priceService.updateUnitPrice(Number(this.unitPriceInput) || 0);
  }

  onTvaRateChange(): void {
    this.priceService.updateTvaRate(Number(this.tvaRateInput) || 18);
  }
}