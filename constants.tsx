
import { Product, UserRole } from './types';

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Alkaline Water', size: '750 ml', type: 'Alkaline', basePrice: 45, availableStock: 500, reservedStock: 0 },
  { id: '2', name: 'Mineral Water', size: '250 ml', type: 'Mineral', basePrice: 10, availableStock: 1200, reservedStock: 0 },
  { id: '3', name: 'Mineral Water', size: '500 ml', type: 'Mineral', basePrice: 15, availableStock: 800, reservedStock: 0 },
  { id: '4', name: 'Mineral Water', size: '1 L', type: 'Mineral', basePrice: 25, availableStock: 400, reservedStock: 0 },
  { id: '5', name: 'Alkaline Water - Case', size: '12 x 750 ml', type: 'Alkaline Bulk', basePrice: 480, availableStock: 50, reservedStock: 0 }, // 12 bottles * 40 = 480 (discounted from 12 * 45 = 540)
  { id: '6', name: 'Mineral Water - Case', size: '24 x 250 ml', type: 'Mineral Bulk', basePrice: 200, availableStock: 100, reservedStock: 0 }, // 24 bottles * 9 = 216 (discounted from 24 * 10 = 240)
];

export const GST_RATE = 0.18; // 18% Total GST (9% CGST + 9% SGST)

export const COLORS = {
  primary: '#b91c1c', // QLOAX Red from PDF
  secondary: '#1e3a8a', // Deep Blue for trust/water
  accent: '#3b82f6', // Bright blue
};
