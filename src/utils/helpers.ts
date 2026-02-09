import { ValidationResponse, PromoCode } from '../types';
import { mockPlayers, promoCodes } from './mockData';

/**
 * Validate player ID and fetch player information
 */
export const validatePlayerId = async (
  playerId: string,
  server?: string
): Promise<ValidationResponse> => {
  // Simulate API call with delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const player = mockPlayers[playerId];
      if (player) {
        resolve({
          success: true,
          nickname: player.nickname,
          level: player.level,
          message: 'ตรวจสอบสำเร็จ',
        });
      } else {
        resolve({
          success: false,
          message: 'ไม่พบข้อมูลผู้เล่น โปรดตรวจสอบ Player ID อีกครั้ง',
        });
      }
    }, 800);
  });
};

/**
 * Validate promo code
 */
export const validatePromoCode = async (code: string): Promise<{ valid: boolean; discount?: number; type?: 'percentage' | 'fixed'; message?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const promoData = promoCodes[code.toUpperCase()];
      if (promoData) {
        resolve({
          valid: true,
          discount: promoData.discount,
          type: promoData.type,
          message: `ใช้โค้ด ${code} สำเร็จ`,
        });
      } else {
        resolve({
          valid: false,
          message: 'โค้ดโปรโมชั่นไม่ถูกต้อง',
        });
      }
    }, 500);
  });
};

/**
 * Calculate final price with discount
 */
export const calculateFinalPrice = (
  basePrice: number,
  discountType?: 'percentage' | 'fixed',
  discountValue?: number
): number => {
  if (!discountType || !discountValue) return basePrice;

  if (discountType === 'percentage') {
    return Math.max(0, basePrice - (basePrice * discountValue) / 100);
  } else {
    return Math.max(0, basePrice - discountValue);
  }
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number, currency: string = 'THB'): string => {
  const symbols: Record<string, string> = {
    THB: '฿',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };

  const symbol = symbols[currency] || currency;
  return `${symbol}${amount.toFixed(2)}`;
};

/**
 * Format Thai currency (Baht)
 */
export const formatBaht = (amount: number): string => {
  return `฿${amount.toFixed(2)}`;
};

/**
 * Generate order ID
 */
export const generateOrderId = (): string => {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 8);
  return `ORD-${timestamp}-${randomStr}`.toUpperCase();
};

/**
 * Validate email
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (Thai format)
 */
export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^(\+66|0)[0-9]{8,9}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
};

/**
 * Mask sensitive data
 */
export const maskSensitiveData = (data: string, showChars: number = 4): string => {
  if (data.length <= showChars) return data;
  const masked = '*'.repeat(data.length - showChars);
  return masked + data.slice(-showChars);
};

/**
 * Format date to Thai format
 */
export const formatThaiDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  return new Intl.DateTimeFormat('th-TH', options).format(date);
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Check if value is empty
 */
export const isEmpty = (value: any): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};
