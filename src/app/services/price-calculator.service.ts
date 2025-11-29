import { Injectable, signal, computed } from '@angular/core';
import { PriceCalculation } from '../models/price.model';

@Injectable({
  providedIn: 'root'
})
export class PriceCalculatorService {
  // Signaux pour les données d'entrée
  quantity = signal<number>(1);
  unitPrice = signal<number>(0);
  tvaRate = signal<number>(18);

  // Signal calculé pour le taux de remise
  discountRate = computed(() => {
    const qty = this.quantity();
    if (qty >= 10 && qty <= 15) return 20;
    if (qty > 15) return 30;
    return 0;
  });

  // Signal calculé pour le calcul complet
  calculation = computed((): PriceCalculation => {
    const qty = this.quantity();
    const price = this.unitPrice();
    const tva = this.tvaRate();
    const discount = this.discountRate();

    const totalHT = qty * price;
    const discountAmount = totalHT * (discount / 100);
    const totalAfterDiscount = totalHT - discountAmount;
    const totalTVA = totalAfterDiscount * (tva / 100);
    const totalTTC = totalAfterDiscount + totalTVA;

    return {
      quantity: qty,
      unitPrice: price,
      tvaRate: tva,
      discountRate: discount,
      totalHT,
      totalTVA,
      totalTTC,
      discountAmount
    };
  });

  // Méthodes pour mettre à jour
  updateQuantity(value: number): void {
    this.quantity.set(Math.max(0, value));
  }

  updateUnitPrice(value: number): void {
    this.unitPrice.set(Math.max(0, value));
  }

  updateTvaRate(value: number): void {
    this.tvaRate.set(Math.max(0, Math.min(100, value)));
  }

  reset(): void {
    this.quantity.set(1);
    this.unitPrice.set(0);
    this.tvaRate.set(18);
  }
}