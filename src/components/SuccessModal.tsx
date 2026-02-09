import React from 'react';
import { CheckCircle, Copy, Download } from 'lucide-react';
import { Order } from '../types';
import { formatBaht, formatThaiDate } from '../utils/helpers';

interface SuccessModalProps {
  order: Order;
  onClose: () => void;
  onDownload?: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  order,
  onClose,
  onDownload,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyOrderId = () => {
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-lg max-w-md w-full overflow-hidden shadow-2xl">
        {/* Success Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400 rounded-full blur-lg opacity-50 animate-pulse" />
              <CheckCircle className="w-16 h-16 text-white relative" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">ชำระเงินสำเร็จ!</h2>
          <p className="text-green-100">ขอบคุณที่ใช้บริการของเรา</p>
        </div>

        {/* Order Details */}
        <div className="p-6 space-y-4">
          {/* Order ID */}
          <div className="bg-slate-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-2">เลขที่คำสั่งซื้อ</p>
            <div className="flex items-center justify-between gap-2">
              <p className="text-white font-mono font-semibold text-lg">{order.id}</p>
              <button
                onClick={handleCopyOrderId}
                className="p-2 hover:bg-slate-700 rounded transition"
                title="คัดลอก"
              >
                <Copy className={`w-5 h-5 ${copied ? 'text-green-400' : 'text-gray-400'}`} />
              </button>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-slate-800/50 rounded-lg p-3">
              <p className="text-gray-400 mb-1">Player ID</p>
              <p className="text-white font-semibold">{order.playerId}</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-3">
              <p className="text-gray-400 mb-1">จำนวน</p>
              <p className="text-cyan-400 font-semibold">{order.amount} Diamonds</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-3">
              <p className="text-gray-400 mb-1">วิธีชำระเงิน</p>
              <p className="text-white font-semibold capitalize">{order.paymentMethod}</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-3">
              <p className="text-gray-400 mb-1">ราคา</p>
              <p className="text-green-400 font-semibold">{formatBaht(order.finalPrice)}</p>
            </div>
          </div>

          {/* Status */}
          <div className="bg-green-900/20 border border-green-700 rounded-lg p-3">
            <p className="text-green-300 text-sm font-semibold">
              ✓ สถานะ: {order.status === 'completed' ? 'เสร็จสิ้น' : 'กำลังประมวลผล'}
            </p>
            <p className="text-gray-400 text-xs mt-1">
              {order.status === 'completed'
                ? 'Diamonds ของคุณจะเข้าบัญชีภายใน 1-5 นาที'
                : 'กรุณารอสักครู่ระหว่างที่ระบบประมวลผลคำสั่งของคุณ'}
            </p>
          </div>

          {/* Promo Info */}
          {order.promoCode && (
            <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
              <p className="text-blue-300 text-sm">
                💰 ใช้โค้ด <span className="font-semibold">{order.promoCode}</span> ประหยัด{' '}
                <span className="font-semibold">{formatBaht(order.price - order.finalPrice)}</span>
              </p>
            </div>
          )}

          {/* Timestamp */}
          <div className="text-center text-xs text-gray-500">
            <p>{formatThaiDate(order.createdAt)}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="border-t border-slate-700 p-4 space-y-2">
          {onDownload && (
            <button
              onClick={onDownload}
              className="w-full py-2 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition duration-200 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              ดาวน์โหลดใบเสร็จ
            </button>
          )}
          <button
            onClick={onClose}
            className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition duration-200"
          >
            ปิด
          </button>
        </div>

        {/* Support Info */}
        <div className="bg-slate-800/50 border-t border-slate-700 p-4 text-center text-xs text-gray-400">
          <p>
            หากมีปัญหา โปรดติดต่อ{' '}
            <a href="mailto:support@cyberpay.com" className="text-cyan-400 hover:text-cyan-300">
              support@cyberpay.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
