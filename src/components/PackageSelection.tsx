import React from 'react';
import { GamePackage } from '../types';
import { Zap, Gift, TrendingUp } from 'lucide-react';
import { formatBaht } from '../utils/helpers';

interface PackageSelectionProps {
  packages: GamePackage[];
  selectedPackage: GamePackage | null;
  onSelectPackage: (pkg: GamePackage) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const PackageSelection: React.FC<PackageSelectionProps> = ({
  packages,
  selectedPackage,
  onSelectPackage,
  onNext,
  onPrevious,
}) => {
  const isSelected = (pkg: GamePackage) => selectedPackage?.id === pkg.id;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">ขั้นตอนที่ 2: เลือกแพ็กเกจ</h2>
        <p className="text-blue-100">เลือกจำนวน Diamond ที่คุณต้องการ</p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            onClick={() => onSelectPackage(pkg)}
            className={`relative cursor-pointer rounded-lg border-2 transition-all duration-200 overflow-hidden group ${
              isSelected(pkg)
                ? 'border-cyan-400 bg-slate-800 shadow-lg shadow-cyan-500/50'
                : 'border-slate-700 bg-slate-900 hover:border-slate-600'
            }`}
          >
            {/* Badge */}
            {pkg.badge && (
              <div className="absolute top-3 right-3 z-10">
                <span className="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {pkg.badge}
                </span>
              </div>
            )}

            {/* Selection Indicator */}
            {isSelected(pkg) && (
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 pointer-events-none" />
            )}

            <div className="p-4 space-y-3">
              {/* Diamond Amount */}
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                <span className="text-2xl font-bold text-white">{pkg.amount.toLocaleString()}</span>
              </div>

              <p className="text-gray-400 text-sm">{pkg.name}</p>

              {/* Bonus Points */}
              {pkg.bonusPoints && (
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <Gift className="w-4 h-4" />
                  <span>+{pkg.bonusPoints} แต้ม</span>
                </div>
              )}

              {/* Price Section */}
              <div className="pt-2 border-t border-slate-700 space-y-1">
                {pkg.originalPrice && pkg.originalPrice !== pkg.price && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 line-through text-sm">
                      {formatBaht(pkg.originalPrice)}
                    </span>
                    {pkg.discount && (
                      <span className="text-red-400 text-sm font-semibold">
                        -{pkg.discount}%
                      </span>
                    )}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 text-2xl font-bold">
                    {formatBaht(pkg.price)}
                  </span>
                </div>
              </div>

              {/* Select Button */}
              <button
                className={`w-full py-2 px-3 rounded-lg font-semibold transition-all duration-200 text-sm ${
                  isSelected(pkg)
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                }`}
              >
                {isSelected(pkg) ? '✓ เลือกแล้ว' : 'เลือก'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Package Summary */}
      {selectedPackage && (
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-gray-400 text-sm">แพ็กเกจที่เลือก</p>
              <p className="text-white font-semibold">{selectedPackage.name}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-sm">ราคา</p>
              <p className="text-cyan-400 text-2xl font-bold">
                {formatBaht(selectedPackage.price)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onPrevious}
          className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition duration-200"
        >
          ← ย้อนกลับ
        </button>
        <button
          onClick={onNext}
          disabled={!selectedPackage}
          className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold rounded-lg transition duration-200 disabled:cursor-not-allowed"
        >
          ถัดไป: ชำระเงิน →
        </button>
      </div>

      {/* Info Box */}
      <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4 flex items-start gap-3">
        <TrendingUp className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-gray-300">
          <span className="text-blue-300 font-semibold">💡 เคล็ดลับ:</span> เลือกแพ็กเกจที่มีป้าย "ประหยัด" เพื่อได้ส่วนลดพิเศษและแต้มโบนัส
        </p>
      </div>
    </div>
  );
};
