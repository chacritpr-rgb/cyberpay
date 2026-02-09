import React, { useState } from 'react';
import { Loader2, CheckCircle, AlertCircle, X } from 'lucide-react';

interface PromoCodeInputProps {
  onApply: (code: string) => Promise<boolean>;
  onClear: () => void;
  isValidating: boolean;
  error: string | null;
  appliedCode: string | null;
  discount: number;
  discountType: 'percentage' | 'fixed' | null;
}

export const PromoCodeInput: React.FC<PromoCodeInputProps> = ({
  onApply,
  onClear,
  isValidating,
  error,
  appliedCode,
  discount,
  discountType,
}) => {
  const [code, setCode] = useState('');

  const handleApply = async () => {
    if (!code.trim()) return;
    const success = await onApply(code);
    if (success) {
      setCode('');
    }
  };

  const handleClear = () => {
    setCode('');
    onClear();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isValidating) {
      handleApply();
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">
        โค้ดโปรโมชั่น (ถ้ามี)
      </label>

      {appliedCode ? (
        <div className="bg-green-900/20 border border-green-700 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <div>
              <p className="text-green-400 font-semibold text-sm">โค้ดถูกใช้งาน</p>
              <p className="text-gray-300 text-sm">
                {appliedCode} - ส่วนลด{' '}
                {discountType === 'percentage' ? `${discount}%` : `฿${discount.toFixed(2)}`}
              </p>
            </div>
          </div>
          <button
            onClick={handleClear}
            className="p-1 hover:bg-green-700/30 rounded transition"
            title="ลบโค้ด"
          >
            <X className="w-5 h-5 text-green-400" />
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyPress={handleKeyPress}
            placeholder="กรอก Promo Code"
            disabled={isValidating}
            className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition"
          />
          <button
            onClick={handleApply}
            disabled={isValidating || !code.trim()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold rounded-lg transition duration-200 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isValidating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">กำลังตรวจสอบ</span>
              </>
            ) : (
              'ใช้โค้ด'
            )}
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2 text-red-400 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {/* Example codes */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-3">
        <p className="text-xs text-gray-400 mb-2">💡 โค้ดตัวอย่าง:</p>
        <div className="flex flex-wrap gap-2">
          {['WELCOME10', 'SAVE50', 'SUMMER20'].map((exampleCode) => (
            <button
              key={exampleCode}
              onClick={() => setCode(exampleCode)}
              className="text-xs bg-slate-700 hover:bg-slate-600 text-cyan-400 px-2 py-1 rounded transition"
            >
              {exampleCode}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
