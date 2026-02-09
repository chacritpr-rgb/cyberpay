import React, { useState } from 'react';
import { StepIndicator } from '../components/StepIndicator';
import { PlayerInfoForm } from '../components/PlayerInfoForm';
import { PackageSelection } from '../components/PackageSelection';
import { PaymentMethodSelection } from '../components/PaymentMethodSelection';
import { PromoCodeInput } from '../components/PromoCodeInput';
import { SuccessModal } from '../components/SuccessModal';
import { useTopUp } from '../hooks/useTopUp';
import { gamePackages, paymentMethods } from '../utils/mockData';
import { ArrowLeft } from 'lucide-react';

interface TopUpPageProps {
  onBack: () => void;
}

const steps = [
  { id: 1, title: 'เลือกเกมและ ID', description: 'ตรวจสอบข้อมูล' },
  { id: 2, title: 'เลือกแพ็กเกจ', description: 'เลือก Diamonds' },
  { id: 3, title: 'ชำระเงิน', description: 'เสร็จสิ้น' },
];

export const TopUpPage: React.FC<TopUpPageProps> = ({ onBack }) => {
  const topUp = useTopUp();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlayerValidate = async (playerId: string, server?: string) => {
    return await topUp.validatePlayer(playerId, server);
  };

  const handleNextStep = () => {
    if (topUp.currentStep < 3) {
      topUp.nextStep();
    }
  };

  const handlePreviousStep = () => {
    if (topUp.currentStep > 1) {
      topUp.previousStep();
    }
  };

  const handleConfirmPayment = async () => {
    const order = topUp.createOrder();
    if (order) {
      setIsProcessing(true);
      // Simulate payment processing
      setTimeout(() => {
        setIsProcessing(false);
        setShowSuccess(true);
      }, 2000);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    topUp.reset();
    onBack();
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition duration-200"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>กลับไปหน้าแรก</span>
      </button>

      {/* Step Indicator */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <StepIndicator
          steps={steps}
          currentStep={topUp.currentStep}
          onStepClick={(step) => {
            if (step < topUp.currentStep) {
              topUp.goToStep(step);
            }
          }}
        />
      </div>

      {/* Step 1: Player Info */}
      {topUp.currentStep === 1 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <PlayerInfoForm
            onValidate={handlePlayerValidate}
            isValidating={topUp.isValidatingPlayer}
            error={topUp.playerValidationError}
            playerInfo={topUp.playerInfo}
            onNext={handleNextStep}
          />
        </div>
      )}

      {/* Step 2: Package Selection */}
      {topUp.currentStep === 2 && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <PackageSelection
            packages={gamePackages}
            selectedPackage={topUp.selectedPackage}
            onSelectPackage={topUp.selectPackage}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        </div>
      )}

      {/* Step 3: Payment */}
      {topUp.currentStep === 3 && (
        <div className="space-y-6">
          {/* Promo Code Section */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h3 className="text-white font-semibold mb-4">โปรโมชั่น</h3>
            <PromoCodeInput
              onApply={topUp.applyPromoCode}
              onClear={topUp.clearPromoCode}
              isValidating={topUp.isValidatingPromo}
              error={topUp.promoValidationError}
              appliedCode={topUp.promoCode || null}
              discount={topUp.promoDiscount}
              discountType={topUp.promoType}
            />
          </div>

          {/* Payment Methods Section */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <PaymentMethodSelection
              paymentMethods={paymentMethods}
              selectedMethod={topUp.selectedPaymentMethod}
              onSelectMethod={topUp.selectPaymentMethod}
              order={topUp.order || topUp.createOrder()}
              onPrevious={handlePreviousStep}
              onConfirm={handleConfirmPayment}
              promoCode={topUp.promoCode || undefined}
              isProcessing={isProcessing}
            />
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && topUp.order && (
        <SuccessModal
          order={topUp.order}
          onClose={handleCloseSuccess}
          onDownload={() => {
            console.log('Download receipt for order:', topUp.order?.id);
          }}
        />
      )}
    </div>
  );
};
