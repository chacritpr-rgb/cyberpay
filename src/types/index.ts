// Game Package Types
export interface GamePackage {
  id: string;
  name: string;
  amount: number;
  currency: string;
  price: number;
  discount?: number;
  bonusPoints?: number;
  badge?: string;
  originalPrice?: number;
}

// Player Information Types
export interface PlayerInfo {
  uid: string;
  playerId: string;
  server?: string;
  nickname?: string;
  isValidated?: boolean;
}

// Payment Method Types
export type PaymentMethodType = 
  | 'promptpay' 
  | 'truemoney' 
  | 'mobile_banking' 
  | '7eleven' 
  | 'credit_card' 
  | 'paypal' 
  | 'usdt' 
  | 'bitcoin';

export interface PaymentMethod {
  id: PaymentMethodType;
  name: string;
  description: string;
  icon: string;
  processingTime: string;
  fee?: number;
  minAmount?: number;
  maxAmount?: number;
  isAvailable: boolean;
}

// Order Types
export interface Order {
  id: string;
  playerId: string;
  packageId: string;
  amount: number;
  price: number;
  paymentMethod: PaymentMethodType;
  promoCode?: string;
  discount?: number;
  finalPrice: number;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

// Validation Response Types
export interface ValidationResponse {
  success: boolean;
  nickname?: string;
  level?: number;
  message?: string;
}

// Promo Code Types
export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  maxDiscount?: number;
  minAmount?: number;
  maxUses?: number;
  currentUses: number;
  expiryDate: Date;
  isActive: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
