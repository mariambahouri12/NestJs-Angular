import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'colorName',
  standalone: true
})
export class ColorNamePipe implements PipeTransform {
  private colorMap: { [key: string]: string } = {
    // Noms basiques
    'red': 'Rouge',
    'green': 'Vert',
    'blue': 'Bleu',
    'yellow': 'Jaune',
    'orange': 'Orange',
    'purple': 'Violet',
    'pink': 'Rose',
    'brown': 'Marron',
    'black': 'Noir',
    'white': 'Blanc',
    'gray': 'Gris',
    'cyan': 'Cyan',
    'magenta': 'Magenta',
    
    // Codes HEX communs
    '#ff0000': 'Rouge Vif',
    '#00ff00': 'Vert Vif',
    '#0000ff': 'Bleu Vif',
    '#ffff00': 'Jaune Vif',
    '#ff00ff': 'Magenta',
    '#00ffff': 'Cyan',
    '#000000': 'Noir',
    '#ffffff': 'Blanc',
    '#808080': 'Gris',
    '#ffa500': 'Orange',
    '#800080': 'Violet',
    '#ffc0cb': 'Rose',
    '#a52a2a': 'Marron',
    
    // Codes RGB
    'rgb(255,0,0)': 'Rouge RGB',
    'rgb(0,255,0)': 'Vert RGB',
    'rgb(0,0,255)': 'Bleu RGB',
    'rgb(255,255,0)': 'Jaune RGB',
    'rgb(255,0,255)': 'Magenta RGB',
    'rgb(0,255,255)': 'Cyan RGB'
  };

  transform(value: string): string {
    if (!value) return 'Non spécifié';
    
    // Nettoyer la valeur
    const cleanValue = value.trim().toLowerCase();
    
    // Retourner le nom correspondant ou la valeur originale
    return this.colorMap[cleanValue] || value;
  }
}