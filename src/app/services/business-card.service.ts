import { Injectable, signal } from '@angular/core';
import { BusinessCard } from '../models/business-card.model';

@Injectable({
  providedIn: 'root'
})
export class BusinessCardService {
  private defaultCard: BusinessCard = {
    fullName: 'Votre Nom',
    title: 'Votre Poste',
    company: 'Votre Entreprise',
    email: 'email@example.com',
    phone: '+33 1 23 45 67 89',
    address: 'Votre Adresse',
    website: 'www.example.com',
    color: '#667eea'
  };

  // Signal pour la carte actuelle
  currentCard = signal<BusinessCard>({...this.defaultCard});

  // Historique des cartes
  cardHistory = signal<BusinessCard[]>([]);

  updateCard(updates: Partial<BusinessCard>): void {
    this.currentCard.update(current => {
      const updated = {...current, ...updates};
      
      // Sauvegarder dans l'historique
      this.cardHistory.update(history => [updated, ...history.slice(0, 4)]);
      
      return updated;
    });
  }

  resetCard(): void {
    this.currentCard.set({...this.defaultCard});
  }

  exportCard(): string {
    return JSON.stringify(this.currentCard(), null, 2);
  }
}