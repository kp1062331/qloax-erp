
export enum UserRole {
  OWNER = 'Owner',
  STAFF = 'Internal Staff',
  SUPPLIER = 'Delivery Supplier',
  RETAILER = 'Retailer',
  CUSTOMER = 'End Customer'
}

export interface Product {
  id: string;
  name: string;
  size: string;
  type: 'Alkaline' | 'Mineral';
  basePrice: number;
  availableStock: number;
  reservedStock: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  role: UserRole;
  items: { productId: string; quantity: number; price: number }[];
  status: 'Pending' | 'Approved' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  date: string;
  total: number;
  gstAmount: number;
  routeId?: string;
}

export interface QCReport {
  id: string;
  batchId: string;
  date: string;
  bottleQuality: 'Pass' | 'Fail';
  capQuality: 'Pass' | 'Fail';
  waterTDS: number;
  alkalinity: number;
  minerals: string;
  status: 'Audit Ready' | 'Draft';
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  type: 'Route-Based' | 'Bulk' | 'Gamified';
  targetRole: UserRole[];
  discountValue: number;
}
