import { useState } from 'react';
import { ChevronRight, Menu, X, Zap } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'topup'>('landing');
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [playerInfo, setPlayerInfo] = useState({ playerId: '', server: 'TH' });
  const [promoCode, setPromoCode] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const games = [
    { id: 'freefire', name: 'Free Fire', icon: '🔥' },
    { id: 'ml', name: 'Mobile Legends', icon: '⚔️' },
    { id: 'pubg', name: 'PUBG Mobile', icon: '🎮' },
    { id: 'genshin', name: 'Genshin Impact', icon: '✨' },
  ];

  const packages = [
    { id: 1, diamonds: 100, price: 35, bonus: 0, discount: 0 },
    { id: 2, diamonds: 310, price: 99, bonus: 31, discount: 10 },
    { id: 3, diamonds: 520, price: 165, bonus: 52, discount: 12 },
    { id: 4, diamonds: 1060, price: 330, bonus: 106, discount: 15 },
    { id: 5, diamonds: 2180, price: 660, bonus: 218, discount: 20 },
    { id: 6, diamonds: 5600, price: 1650, bonus: 560, discount: 25, oldPrice: 1800 },
  ];

  const paymentMethods = [
    { id: 'promptpay', name: 'PromptPay', icon: '📱', time: 'ทันที - 1 นาที' },
    { id: 'truemoney', name: 'TrueMoney Wallet', icon: '💚', time: 'ทันที - 5 นาที' },
    { id: 'mobilebanking', name: 'Mobile Banking', icon: '🏦', time: '1-5 นาที' },
    { id: '7eleven', name: '7-Eleven', icon: '🏪', time: '5-15 นาที' },
    { id: 'creditcard', name: 'Credit/Debit Card', icon: '💳', time: 'ทันที - 1 นาที' },
    { id: 'paypal', name: 'PayPal', icon: '🅿️', time: 'ทันที - 1 นาที' },
    { id: 'usdt', name: 'USDT (Tether)', icon: '💵', time: '5-30 นาที' },
    { id: 'bitcoin', name: 'Bitcoin', icon: '₿', time: '10-60 นาที' },
  ];

  const promoCodes: { [key: string]: number } = {
    WELCOME10: 0.1,
    SAVE50: 50,
    SUMMER20: 0.2,
    LUCKY100: 100,
  };

  const calculatePrice = () => {
    if (!selectedPackage) return 0;
    const pkg = packages.find(p => p.id === selectedPackage);
    if (!pkg) return 0;
    
    let price = pkg.price;
    if (promoCode in promoCodes) {
      const discount = promoCodes[promoCode];
      if (discount < 1) {
        price = price * (1 - discount);
      } else {
        price = Math.max(0, price - discount);
      }
    }
    return Math.round(price * 100) / 100;
  };

  const handleCheckout = () => {
    if (currentStep === 1) {
      if (!playerInfo.playerId) {
        alert('กรุณากรอก Player ID');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!selectedPackage) {
        alert('กรุณาเลือกแพ็กเกจ');
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (!selectedPayment) {
        alert('กรุณาเลือกวิธีชำระเงิน');
        return;
      }
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setCurrentPage('landing');
        setCurrentStep(1);
        setSelectedPackage(null);
        setSelectedPayment(null);
        setPlayerInfo({ playerId: '', server: 'TH' });
        setPromoCode('');
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition"
              onClick={() => {
                setCurrentPage('landing');
                setCurrentStep(1);
                setSelectedPackage(null);
              }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white hidden sm:inline">CYBERPAY</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-cyan-400 transition">หน้าแรก</a>
              <a href="#" className="text-gray-300 hover:text-cyan-400 transition">ประวัติการเติม</a>
              <a href="#" className="text-gray-300 hover:text-cyan-400 transition">VIP</a>
              <a href="#" className="text-gray-300 hover:text-cyan-400 transition">ข่าวเลือก</a>
              <button className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition">
                เข้าสู่ระบบ
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <a href="#" className="block text-gray-300 hover:text-cyan-400 py-2">หน้าแรก</a>
              <a href="#" className="block text-gray-300 hover:text-cyan-400 py-2">ประวัติการเติม</a>
              <a href="#" className="block text-gray-300 hover:text-cyan-400 py-2">VIP</a>
              <button className="w-full px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-lg">
                เข้าสู่ระบบ
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20">
        {currentPage === 'landing' ? (
          // Landing Page
          <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
              {/* Animated Background */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
              </div>

              <div className="relative max-w-4xl mx-auto text-center">
                <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-500/50">
                  <span className="text-cyan-400 text-sm font-semibold flex items-center gap-2 justify-center">
                    <Zap className="w-4 h-4" />
                    ผลลัพธ์ที่รับรองแบบรีเทล 1
                  </span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  เติมเกม ง่าย รวดเร็ว ปลอดภัย
                </h1>

                <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                  บริการเติมเงินอนไลน์ที่ไว้วางใจ สำหรับเกมเมอร์ทั่วไป พร้อมโปรโมชั่นที่เสถียร
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                  <button
                    onClick={() => setCurrentPage('topup')}
                    className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition transform hover:scale-105"
                  >
                    เริ่มเติมเงินเลย
                  </button>
                  <button className="px-8 py-3 border border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400/10 transition">
                    สมัครสมาชิก VIP
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-cyan-400">100K+</div>
                    <div className="text-sm text-gray-400">ผู้ใช้งาน</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-cyan-400">24/7</div>
                    <div className="text-sm text-gray-400">บริการ</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-cyan-400">50+</div>
                    <div className="text-sm text-gray-400">เกม</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20 max-w-6xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-white">ทำไมต้องเลือก CYBERPAY</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: '⚡', title: 'เร็ว', desc: 'รับเงินใน 1-5 นาที' },
                  { icon: '🛡️', title: 'ปลอดภัย', desc: 'เข้ารหัส 100%' },
                  { icon: '💰', title: 'ราคาดี', desc: 'ส่วนลดสูงสุด' },
                  { icon: '🎧', title: '24/7', desc: 'ฝ่ายสนับสนุน' },
                ].map((feature, idx) => (
                  <div key={idx} className="p-6 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition">
                    <div className="text-3xl mb-3">{feature.icon}</div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20 max-w-6xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-white">วิธีการชำระเงิน</h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {paymentMethods.slice(0, 8).map((method) => (
                  <div key={method.id} className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg text-center hover:border-cyan-500/50 transition">
                    <div className="text-3xl mb-2">{method.icon}</div>
                    <div className="text-sm font-semibold text-white">{method.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          // Top-up Page
          <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-2xl mx-auto">
              {/* Step Indicator */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-8">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex flex-col items-center flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
                        step < currentStep ? 'bg-cyan-500 text-white' :
                        step === currentStep ? 'bg-cyan-400 text-white' :
                        'bg-slate-700 text-gray-400'
                      }`}>
                        {step < currentStep ? '✓' : step}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-400 mt-2 text-center">
                        {step === 1 && 'เลือกเกม'}
                        {step === 2 && 'เลือกแพ็ก'}
                        {step === 3 && 'ชำระเงิน'}
                      </div>
                      {step < 3 && (
                        <div className={`h-1 w-full mt-4 transition ${
                          step < currentStep ? 'bg-cyan-500' : 'bg-slate-700'
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 1: Select Game */}
              {currentStep === 1 && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">เลือกเกมที่ต้องการเติม</h2>
                  
                  <div className="space-y-3 mb-6">
                    {games.map((game) => (
                      <button
                        key={game.id}
                        onClick={() => setSelectedGame(game.id)}
                        className={`w-full p-4 rounded-lg border-2 transition text-left ${
                          selectedGame === game.id
                            ? 'border-cyan-400 bg-cyan-400/10'
                            : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{game.icon}</span>
                          <span className="text-white font-semibold">{game.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Player Info */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Player ID</label>
                      <input
                        type="text"
                        placeholder="กรอก User ID / Player ID"
                        value={playerInfo.playerId}
                        onChange={(e) => setPlayerInfo({ ...playerInfo, playerId: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                      />
                      <p className="text-xs text-gray-400 mt-1">* กรุณากรอก Player ID ให้ถูกต้องก่อนดำเนินการ</p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Server</label>
                      <select
                        value={playerInfo.server}
                        onChange={(e) => setPlayerInfo({ ...playerInfo, server: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="TH">Thailand</option>
                        <option value="SEA">Southeast Asia</option>
                        <option value="GLOBAL">Global</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition"
                  >
                    ถัดไป <ChevronRight className="inline w-4 h-4 ml-2" />
                  </button>
                </div>
              )}

              {/* Step 2: Select Package */}
              {currentStep === 2 && selectedGame && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="text-cyan-400 hover:text-cyan-300 transition"
                    >
                      ← ย้อนกลับ
                    </button>
                    <h2 className="text-2xl font-bold text-white">เลือกแพ็กเกจ</h2>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                    {packages.map((pkg) => (
                      <button
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkg.id)}
                        className={`p-4 rounded-lg border-2 transition relative ${
                          selectedPackage === pkg.id
                            ? 'border-cyan-400 bg-cyan-400/10'
                            : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                        }`}
                      >
                        {pkg.discount > 0 && (
                          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            -{pkg.discount}%
                          </div>
                        )}
                        <div className="text-cyan-400 font-bold text-lg mb-1">💎 {pkg.diamonds}</div>
                        <div className="text-white font-semibold mb-1">฿{pkg.price}</div>
                        {pkg.bonus > 0 && (
                          <div className="text-green-400 text-xs">+{pkg.bonus} แต้ม</div>
                        )}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition"
                  >
                    ถัดไป <ChevronRight className="inline w-4 h-4 ml-2" />
                  </button>
                </div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 3 && selectedPackage && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="text-cyan-400 hover:text-cyan-300 transition"
                    >
                      ← ย้อนกลับ
                    </button>
                    <h2 className="text-2xl font-bold text-white">เลือกวิธีชำระเงิน</h2>
                  </div>

                  {/* Order Summary */}
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">สรุปคำสั่งซื้อ</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-300">
                        <span>เกม:</span>
                        <span className="text-white">{games.find(g => g.id === selectedGame)?.name}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Player ID:</span>
                        <span className="text-white">{playerInfo.playerId}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>แพ็กเกจ:</span>
                        <span className="text-white">{packages.find(p => p.id === selectedPackage)?.diamonds} Diamonds</span>
                      </div>
                      <div className="border-t border-slate-600 pt-2 mt-2 flex justify-between text-cyan-400 font-semibold">
                        <span>ราคา:</span>
                        <span>฿{calculatePrice()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-300 mb-2">โปรโมชั่นโค้ด (ถ้ามี)</label>
                    <input
                      type="text"
                      placeholder="กรอก Promo Code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    />
                    <p className="text-xs text-gray-400 mt-1">ตัวอย่าง: WELCOME10, SAVE50, SUMMER20</p>
                  </div>

                  {/* Payment Methods */}
                  <div className="space-y-3 mb-6">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`w-full p-4 rounded-lg border-2 transition text-left ${
                          selectedPayment === method.id
                            ? 'border-cyan-400 bg-cyan-400/10'
                            : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{method.icon}</span>
                            <div>
                              <div className="text-white font-semibold">{method.name}</div>
                              <div className="text-xs text-gray-400">{method.time}</div>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition"
                  >
                    ชำระเงิน ฿{calculatePrice()}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 max-w-md w-full text-center animate-in fade-in zoom-in">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">การชำระเงินสำเร็จ!</h2>
            <p className="text-gray-300 mb-4">ขอบคุณที่ใช้บริการ CYBERPAY</p>
            <p className="text-sm text-gray-400">กำลังกลับไปหน้าแรก...</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm">
          <p>&copy; 2024 CYBERPAY. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
