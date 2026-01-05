
import { Product, UserRole } from './types';

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Alkaline Water', size: '750 ml', type: 'Alkaline', basePrice: 45, availableStock: 500, reservedStock: 0 },
  { id: '2', name: 'Mineral Water', size: '250 ml', type: 'Mineral', basePrice: 10, availableStock: 1200, reservedStock: 0 },
  { id: '3', name: 'Mineral Water', size: '500 ml', type: 'Mineral', basePrice: 15, availableStock: 800, reservedStock: 0 },
  { id: '4', name: 'Mineral Water', size: '1 L', type: 'Mineral', basePrice: 25, availableStock: 400, reservedStock: 0 },
];

export const GST_RATE = 0.18; // 18% Total GST (9% CGST + 9% SGST)

export const COLORS = {
  primary: '#b91c1c', // QLOAX Red from PDF
  secondary: '#1e3a8a', // Deep Blue for trust/water
  accent: '#3b82f6', // Bright blue
};
