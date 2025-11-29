export interface PriceCalculation {
  quantity: number;
  unitPrice: number;
  tvaRate: number;
  discountRate: number;
  totalHT: number;
  totalTVA: number;
  totalTTC: number;
  discountAmount: number;
}