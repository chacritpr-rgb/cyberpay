import React, { useState } from 'react';
import { PaymentMethod, PaymentMethodType, Order } from '../types';
import { Loader2, CheckCircle, AlertCircle, Copy } from 'lucide-react';
import { formatBaht } from '../utils/helpers';

interface PaymentMethodSelectionProps {
  paymentMethods: PaymentMethod[];
  selectedMethod: PaymentMethodType | null;
  onSelectMethod: (method: PaymentMethodType) => void;
  order: Order | null;
  onPrevious: () => void;
  onConfirm: () => void;
  promoCode?: string;
  isProcessing?: boolean;
}

export const PaymentMethodSelection: React.FC<PaymentMethodSelectionProps> = ({
  paymentMethods,
  selectedMethod,
  onSelectMethod,
  order,
  onPrevious,
  onConfirm,
  promoCode,
  isProcessing = false,
}) => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const selectedPaymentInfo = paymentMethods.find((m) => m.id === selectedMethod);
  const availableMethods = paymentMethods.filter((m) => m.isAvailable);

  // Group payment methods by category
  const groupedMethods = {
    'ช่องทางไทย': availableMethods.filter((m) =>
      ['promptpay', 'truemoney', 'mobile_banking', '7eleven'].includes(m.id)
    ),
    'บัตรและกระเป๋าเงิน': availableMethods.filter((m) =>
      ['credit_card', 'paypal'].includes(m.id)
    ),
    'คริปโต': availableMethods.filter((m) =>
      ['usdt', 'bitcoin'].includes(m.id)
    ),
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">ขั้นตอนที่ 3: ชำระเงิน</h2>
        <p className="text-blue-100">เลือกวิธีการชำระเงินที่คุณต้องการ</p>
      </div>

      {/* Order Summary */}
      {order && (
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-4 space-y-3">
          <h3 className="text-white font-semibold mb-3">สรุปคำสั่งซื้อ</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-gray-400">Player ID</p>
              <p className="text-white font-semibold">{order.playerId}</p>
            </div>
            <div>
              <p className="text-gray-400">แพ็กเกจ</p>
              <p className="text-white font-semibold">{order.amount} Diamonds</p>
            </div>
            <div>
              <p className="text-gray-400">ราคาเดิม</p>
              <p className="text-white font-semibold">{formatBaht(order.price)}</p>
            </div>
            {order.discount > 0 && (
              <div>
                <p className="text-gray-400">ส่วนลด</p>
                <p className="text-green-400 font-semibold">-{formatBaht(order.price - order.finalPrice)}</p>
              </div>
            )}
            {promoCode && (
              <div>
                <p className="text-gray-400">โค้ดโปรโมชั่น</p>
                <p className="text-cyan-400 font-semibold">{promoCode}</p>
              </div>
            )}
            <div className="col-span-2 border-t border-slate-700 pt-3">
              <div className="flex justify-between items-center">
                <p className="text-gray-300">ราคาสุทธิ</p>
                <p className="text-cyan-400 text-xl font-bold">{formatBaht(order.finalPrice)}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Methods */}
      <div className="space-y-4">
        {Object.entries(groupedMethods).map(([category, methods]) =>
          methods.length > 0 ? (
            <div key={category}>
              <h3 className="text-gray-300 font-semibold text-sm mb-3 uppercase tracking-wide">
                {category}
              </h3>
              <div className="space-y-2">
                {methods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => onSelectMethod(method.id)}
                    className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                      selectedMethod === method.id
                        ? 'border-cyan-400 bg-slate-800 shadow-lg shadow-cyan-500/30'
                        : 'border-slate-700 bg-slate-900 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <p className="text-white font-semibold">{method.name}</p>
                          <p className="text-gray-400 text-sm">{method.description}</p>
                          <p className="text-cyan-400 text-xs mt-1">
                            ⏱️ {method.processingTime}
                          </p>
                        </div>
                      </div>
                      {selectedMethod === method.id && (
                        <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null
        )}
      </div>

      {/* Payment Details */}
      {selectedPaymentInfo && (
        <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4 space-y-3">
          <h3 className="text-blue-300 font-semibold flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            รายละเอียดการชำระเงิน
          </h3>
          <div className="space-y-2 text-sm text-gray-300">
            <p>
              <span className="text-gray-400">วิธีการ:</span> {selectedPaymentInfo.name}
            </p>
            <p>
              <span className="text-gray-400">เวลาประมวลผล:</span> {selectedPaymentInfo.processingTime}
            </p>
            {selectedPaymentInfo.fee && (
              <p>
                <span className="text-gray-400">ค่าธรรมเนียม:</span> {formatBaht(selectedPaymentInfo.fee)}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onPrevious}
          disabled={isProcessing}
          className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-700 text-white font-semibold rounded-lg transition duration-200 disabled:cursor-not-allowed"
        >
          ← ย้อนกลับ
        </button>
        <button
          onClick={onConfirm}
          disabled={!selectedMethod || isProcessing}
          className="flex-1 py-3 px-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold rounded-lg transition duration-200 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              กำลังประมวลผล...
            </>
          ) : (
            <>
              ✓ ยืนยันและชำระเงิน
            </>
          )}
        </button>
      </div>

      {/* Security Info */}
      <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
        <p className="text-sm text-gray-300">
          🔒 <span className="text-green-300 font-semibold">ปลอดภัย:</span> ข้อมูลของคุณได้รับการเข้ารหัส SSL และได้รับการคุ้มครองอย่างสมบูรณ์
        </p>
      </div>
    </div>
  );
};
