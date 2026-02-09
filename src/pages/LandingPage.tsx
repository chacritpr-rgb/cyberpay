import React from 'react';
import { Zap, Shield, Zap as ZapIcon, Clock, Users, TrendingUp } from 'lucide-react';

interface LandingPageProps {
  onStartTopUp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartTopUp }) => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur-3xl" />
        <div className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-semibold">
                <Zap className="w-4 h-4" />
                เติมเงินเกมอย่างรวดเร็ว
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                เติมเงิน ง่าย รวดเร็ว
              </span>
              <br />
              <span className="text-white">ปลอดภัยและเชื่อถือได้</span>
            </h1>

            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              แพลตฟอร์มเติมเงินเกมที่ครบครัน ด้วยหลายวิธีการชำระเงิน ส่วนลดพิเศษ และบริการที่รวดเร็ว
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={onStartTopUp}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg transition duration-200 shadow-lg shadow-cyan-500/30"
              >
                เริ่มเติมเงินเลย
              </button>
              <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg border border-slate-700 transition duration-200">
                ดูเพิ่มเติม
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-700">
              <div>
                <p className="text-2xl font-bold text-cyan-400">100K+</p>
                <p className="text-sm text-gray-400">ผู้ใช้งาน</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-400">24/7</p>
                <p className="text-sm text-gray-400">บริการ</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-400">50+</p>
                <p className="text-sm text-gray-400">เกมที่รองรับ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              ทำไมต้องเลือก CYBERPAY?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              เรามอบประสบการณ์การเติมเงินที่ดีที่สุดพร้อมบริการลูกค้าที่เป็นเลิศ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition duration-200">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-4">
                <ZapIcon className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">รวดเร็ว</h3>
              <p className="text-gray-400 text-sm">
                ชำระเงินและได้รับ Diamonds ทันที ไม่ต้องรอนาน
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition duration-200">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">ปลอดภัย</h3>
              <p className="text-gray-400 text-sm">
                เข้ารหัส SSL และคุ้มครองข้อมูลส่วนตัวของคุณ
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition duration-200">
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">ประหยัด</h3>
              <p className="text-gray-400 text-sm">
                ส่วนลดพิเศษและโปรโมชั่นทุกวัน
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition duration-200">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">24/7</h3>
              <p className="text-gray-400 text-sm">
                บริการตลอด 24 ชั่วโมง ทุกวัน
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition duration-200">
              <div className="w-12 h-12 bg-pink-500/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">ซัพพอร์ต</h3>
              <p className="text-gray-400 text-sm">
                ทีมซัพพอร์ตพร้อมช่วยเหลือ
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition duration-200">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">หลายวิธี</h3>
              <p className="text-gray-400 text-sm">
                8+ วิธีการชำระเงิน ให้เลือก
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section id="payment" className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              วิธีการชำระเงิน
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              เลือกวิธีการชำระเงินที่สะดวกที่สุดสำหรับคุณ
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '📱', name: 'PromptPay' },
              { icon: '💚', name: 'TrueMoney' },
              { icon: '🏦', name: 'Mobile Banking' },
              { icon: '🏪', name: '7-Eleven' },
              { icon: '💳', name: 'Credit Card' },
              { icon: '🅿️', name: 'PayPal' },
              { icon: '💵', name: 'USDT' },
              { icon: '₿', name: 'Bitcoin' },
            ].map((method) => (
              <div
                key={method.name}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center hover:border-cyan-500/50 transition duration-200"
              >
                <div className="text-3xl mb-2">{method.icon}</div>
                <p className="text-white text-sm font-semibold">{method.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              พร้อมเติมเงินแล้วหรือยัง?
            </h2>
            <p className="text-cyan-100 mb-8 max-w-2xl mx-auto">
              เริ่มต้นการเติมเงินของคุณในเพียงไม่กี่คลิก
            </p>
            <button
              onClick={onStartTopUp}
              className="px-8 py-3 bg-white hover:bg-gray-100 text-cyan-600 font-semibold rounded-lg transition duration-200"
            >
              เติมเงินเลย
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              คำถามที่พบบ่อย
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Diamonds จะเข้าบัญชีของฉันเมื่อไหร่?',
                a: 'ปกติจะเข้าทันที แต่บางครั้งอาจใช้เวลา 1-5 นาที ขึ้นอยู่กับวิธีการชำระเงิน',
              },
              {
                q: 'ฉันสามารถใช้โปรโมชั่นหลายครั้งได้หรือไม่?',
                a: 'โปรโมชั่นแต่ละรหัสมีข้อกำหนดการใช้งาน โปรดตรวจสอบรายละเอียดก่อนใช้',
              },
              {
                q: 'ฉันสามารถยกเลิกคำสั่งซื้อได้หรือไม่?',
                a: 'ไม่สามารถยกเลิกได้หลังจากชำระเงินเสร็จ แต่คุณสามารถติดต่อซัพพอร์ตเพื่อขอความช่วยเหลือ',
              },
              {
                q: 'ข้อมูลของฉันปลอดภัยหรือไม่?',
                a: 'ใช่ เรามีการเข้ารหัส SSL และปฏิบัติตามมาตรฐานความปลอดภัยสูงสุด',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-cyan-500/50 transition duration-200"
              >
                <h3 className="text-white font-semibold mb-2">{item.q}</h3>
                <p className="text-gray-400 text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
