import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-700 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">CYBERPAY</h3>
            <p className="text-gray-400 text-sm mb-4">
              แพลตฟอร์มเติมเงินเกมที่ปลอดภัยและรวดเร็ว ด้วยหลายวิธีการชำระเงิน
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">ลิงก์ด่วน</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  หน้าแรก
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  เกมที่รองรับ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  ราคา
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  บล็อก
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">ความช่วยเหลือ</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  ติดต่อเรา
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  นโยบายความเป็นส่วนตัว
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition">
                  เงื่อนไขการใช้บริการ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">ติดต่อเรา</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:support@cyberpay.com" className="text-gray-400 hover:text-cyan-400 transition">
                  support@cyberpay.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <a href="tel:+66812345678" className="text-gray-400 hover:text-cyan-400 transition">
                  +66 81-234-5678
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">
                  Bangkok, Thailand
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-start gap-3">
              <div className="text-cyan-400 text-2xl">⚡</div>
              <div>
                <h5 className="text-white font-semibold text-sm">รวดเร็ว</h5>
                <p className="text-gray-400 text-xs">ชำระเงินและได้รับ Diamonds ทันที</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-green-400 text-2xl">🔒</div>
              <div>
                <h5 className="text-white font-semibold text-sm">ปลอดภัย</h5>
                <p className="text-gray-400 text-xs">เข้ารหัส SSL และคุ้มครองข้อมูล</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-purple-400 text-2xl">💰</div>
              <div>
                <h5 className="text-white font-semibold text-sm">ประหยัด</h5>
                <p className="text-gray-400 text-xs">ส่วนลดและโปรโมชั่นพิเศษ</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-500 text-sm border-t border-slate-700 pt-6">
            <p>© 2026 CYBERPAY. All rights reserved.</p>
            <p className="mt-2 text-xs">
              Developed with ❤️ for gamers worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
