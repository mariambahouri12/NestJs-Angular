import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'website',
  standalone: true
})
export class WebsitePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    
    // Supprimer http://, https://, www.
    let clean = value.replace(/^(https?:\/\/)?(www\.)?/, '');
    
    // Limiter la longueur
    return clean.length > 20 ? clean.substring(0, 20) + '...' : clean;
  }
}