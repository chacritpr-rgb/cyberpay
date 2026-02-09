import { useState, useCallback } from 'react';
import { GamePackage, PaymentMethodType, PlayerInfo, Order } from '../types';
import { validatePlayerId, validatePromoCode, calculateFinalPrice, generateOrderId } from '../utils/helpers';

interface TopUpState {
  currentStep: number;
  playerInfo: PlayerInfo | null;
  selectedPackage: GamePackage | null;
  selectedPaymentMethod: PaymentMethodType | null;
  promoCode: string;
  promoDiscount: number;
  promoType: 'percentage' | 'fixed' | null;
  isValidatingPlayer: boolean;
  isValidatingPromo: boolean;
  playerValidationError: string | null;
  promoValidationError: string | null;
  order: Order | null;
}

export const useTopUp = () => {
  const [state, setState] = useState<TopUpState>({
    currentStep: 1,
    playerInfo: null,
    selectedPackage: null,
    selectedPaymentMethod: null,
    promoCode: '',
    promoDiscount: 0,
    promoType: null,
    isValidatingPlayer: false,
    isValidatingPromo: false,
    playerValidationError: null,
    promoValidationError: null,
    order: null,
  });

  // Update player info
  const updatePlayerInfo = useCallback((info: PlayerInfo) => {
    setState((prev) => ({
      ...prev,
      playerInfo: info,
      playerValidationError: null,
    }));
  }, []);

  // Validate player
  const validatePlayer = useCallback(async (playerId: string, server?: string) => {
    setState((prev) => ({
      ...prev,
      isValidatingPlayer: true,
      playerValidationError: null,
    }));

    try {
      const response = await validatePlayerId(playerId, server);
      if (response.success) {
        setState((prev) => ({
          ...prev,
          playerInfo: {
            uid: '',
            playerId,
            server,
            nickname: response.nickname,
            isValidated: true,
          },
          isValidatingPlayer: false,
        }));
        return true;
      } else {
        setState((prev) => ({
          ...prev,
          playerValidationError: response.message || 'ตรวจสอบไม่สำเร็จ',
          isValidatingPlayer: false,
        }));
        return false;
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        playerValidationError: 'เกิดข้อผิดพลาดในการตรวจสอบ',
        isValidatingPlayer: false,
      }));
      return false;
    }
  }, []);

  // Select package
  const selectPackage = useCallback((pkg: GamePackage) => {
    setState((prev) => ({
      ...prev,
      selectedPackage: pkg,
    }));
  }, []);

  // Select payment method
  const selectPaymentMethod = useCallback((method: PaymentMethodType) => {
    setState((prev) => ({
      ...prev,
      selectedPaymentMethod: method,
    }));
  }, []);

  // Validate and apply promo code
  const applyPromoCode = useCallback(async (code: string) => {
    if (!code.trim()) {
      setState((prev) => ({
        ...prev,
        promoCode: '',
        promoDiscount: 0,
        promoType: null,
        promoValidationError: null,
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      isValidatingPromo: true,
      promoValidationError: null,
    }));

    try {
      const response = await validatePromoCode(code);
      if (response.valid) {
        setState((prev) => ({
          ...prev,
          promoCode: code,
          promoDiscount: response.discount || 0,
          promoType: response.type || null,
          isValidatingPromo: false,
        }));
        return true;
      } else {
        setState((prev) => ({
          ...prev,
          promoValidationError: response.message || 'โค้ดไม่ถูกต้อง',
          isValidatingPromo: false,
        }));
        return false;
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        promoValidationError: 'เกิดข้อผิดพลาดในการตรวจสอบโค้ด',
        isValidatingPromo: false,
      }));
      return false;
    }
  }, []);

  // Clear promo code
  const clearPromoCode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      promoCode: '',
      promoDiscount: 0,
      promoType: null,
      promoValidationError: null,
    }));
  }, []);

  // Go to next step
  const nextStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, 3),
    }));
  }, []);

  // Go to previous step
  const previousStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1),
    }));
  }, []);

  // Go to specific step
  const goToStep = useCallback((step: number) => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(1, Math.min(step, 3)),
    }));
  }, []);

  // Calculate final price
  const calculateFinalPriceValue = useCallback((): number => {
    if (!state.selectedPackage) return 0;
    return calculateFinalPrice(
      state.selectedPackage.price,
      state.promoType,
      state.promoDiscount
    );
  }, [state.selectedPackage, state.promoType, state.promoDiscount]);

  // Create order
  const createOrder = useCallback((): Order | null => {
    if (!state.playerInfo || !state.selectedPackage || !state.selectedPaymentMethod) {
      return null;
    }

    const finalPrice = calculateFinalPriceValue();
    const order: Order = {
      id: generateOrderId(),
      playerId: state.playerInfo.playerId,
      packageId: state.selectedPackage.id,
      amount: state.selectedPackage.amount,
      price: state.selectedPackage.price,
      paymentMethod: state.selectedPaymentMethod,
      promoCode: state.promoCode || undefined,
      discount: state.promoDiscount,
      finalPrice,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setState((prev) => ({
      ...prev,
      order,
    }));

    return order;
  }, [state, calculateFinalPriceValue]);

  // Reset all
  const reset = useCallback(() => {
    setState({
      currentStep: 1,
      playerInfo: null,
      selectedPackage: null,
      selectedPaymentMethod: null,
      promoCode: '',
      promoDiscount: 0,
      promoType: null,
      isValidatingPlayer: false,
      isValidatingPromo: false,
      playerValidationError: null,
      promoValidationError: null,
      order: null,
    });
  }, []);

  return {
    // State
    ...state,
    finalPrice: calculateFinalPriceValue(),

    // Actions
    updatePlayerInfo,
    validatePlayer,
    selectPackage,
    selectPaymentMethod,
    applyPromoCode,
    clearPromoCode,
    nextStep,
    previousStep,
    goToStep,
    createOrder,
    reset,
  };
};
