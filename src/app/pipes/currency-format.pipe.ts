import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyFormat',
  standalone: true
})
export class CurrencyFormatPipe implements PipeTransform {
  transform(value: number, currency: string = '€', decimals: number = 2): string {
    if (value == null || isNaN(value)) return `0.00 ${currency}`;
    
    return `${value.toFixed(decimals)} ${currency}`;
  }
}