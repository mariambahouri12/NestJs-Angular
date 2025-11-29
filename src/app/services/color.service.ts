import { Injectable, signal } from '@angular/core';

export interface ColorInfo {
  name: string;
  value: string;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ColorService {
  private colorHistory = signal<ColorInfo[]>([]);
  private favoriteColors = signal<string[]>([]);

  // CORRECTION : Retourner directement le signal
  getColorHistory = () => this.colorHistory.asReadonly();
  getFavoriteColors = () => this.favoriteColors.asReadonly();

  addToHistory(color: string): void {
    if (!this.isValidColor(color)) return;

    const colorInfo: ColorInfo = {
      name: color,
      value: color,
      timestamp: new Date()
    };

    this.colorHistory.update(history => {
      const filtered = history.filter(c => c.value !== color);
      return [colorInfo, ...filtered].slice(0, 10);
    });
  }

  toggleFavorite(color: string): void {
    if (!this.isValidColor(color)) return;

    this.favoriteColors.update(favorites => {
      if (favorites.includes(color)) {
        return favorites.filter(fav => fav !== color);
      } else {
        return [...favorites, color];
      }
    });
  }

  isValidColor(color: string): boolean {
    if (!color || color.trim() === '') return false;
    
    const s = new Option().style;
    s.color = color;
    return s.color !== '' && s.color !== 'inherit';
  }

  clearHistory(): void {
    this.colorHistory.set([]);
  }

  clearFavorites(): void {
    this.favoriteColors.set([]);
  }
}