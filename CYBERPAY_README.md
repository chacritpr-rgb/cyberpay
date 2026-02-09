# CYBERPAY - Game Top-up Platform

แพลตฟอร์มเติมเงินเกมที่ครบครัน ด้วยการตรวจสอบข้อมูลผู้เล่น การเลือกแพ็กเกจ และการชำระเงินผ่านหลายช่องทาง

## 🎮 ฟีเจอร์หลัก

### 1. **ตรวจสอบข้อมูลผู้เล่น (Player Validation)**
- ✓ กรอก Player ID และเลือก Server
- ✓ ตรวจสอบข้อมูลอัตโนมัติผ่าน API
- ✓ แสดงชื่อตัวละคร (Nickname) และระดับ
- ✓ ป้องกันข้อผิดพลาดก่อนชำระเงิน

### 2. **เลือกแพ็กเกจ (Package Selection)**
- ✓ 6 แพ็กเกจ Diamond ให้เลือก
- ✓ แสดงราคาเดิมและราคาพิเศษ
- ✓ ป้ายแสดงส่วนลด (Discount Badge)
- ✓ แต้มโบนัส (Bonus Points) สำหรับแพ็กเกจพิเศษ
- ✓ Grid layout ที่ปรับตัวได้

### 3. **โปรโมชั่น (Promo Code)**
- ✓ ใช้โค้ดโปรโมชั่นเพื่อรับส่วนลด
- ✓ สนับสนุน 2 ประเภท: Percentage และ Fixed Amount
- ✓ ตัวอย่างโค้ด: WELCOME10, SAVE50, SUMMER20, LUCKY100
- ✓ Validation และข้อความแสดงข้อผิดพลาด

### 4. **วิธีการชำระเงิน (Payment Methods)**
- ✓ **ช่องทางไทย**: PromptPay, TrueMoney, Mobile Banking, 7-Eleven
- ✓ **บัตรและกระเป๋า**: Credit/Debit Card, PayPal
- ✓ **คริปโต**: USDT (Tether), Bitcoin
- ✓ แสดงเวลาประมวลผลสำหรับแต่ละวิธี

### 5. **สรุปคำสั่งซื้อ (Order Summary)**
- ✓ แสดงรายละเอียด Player ID, แพ็กเกจ, ราคา
- ✓ คำนวณส่วนลดและราคาสุทธิ
- ✓ แสดงโค้ดโปรโมชั่นที่ใช้
- ✓ Order confirmation modal

### 6. **ความปลอดภัย (Security)**
- ✓ เข้ารหัส SSL
- ✓ ป้องกันข้อมูลส่วนตัว
- ✓ Validation ทั้งหน้า client และ server

## 📁 โครงสร้างโปรเจกต์

```
src/
├── main.tsx                 # Entry point
├── App.tsx                  # Main app component
├── index.css                # Global styles
├── types/
│   └── index.ts            # TypeScript types
├── utils/
│   ├── mockData.ts         # Mock data
│   └── helpers.ts          # Utility functions
├── hooks/
│   └── useTopUp.ts         # Custom hook
├── components/
│   ├── Header.tsx          # Header component
│   ├── Footer.tsx          # Footer component
│   ├── StepIndicator.tsx   # Step progress indicator
│   ├── PlayerInfoForm.tsx  # Player info input
│   ├── PackageSelection.tsx # Package selection
│   ├── PaymentMethodSelection.tsx # Payment methods
│   ├── PromoCodeInput.tsx  # Promo code input
│   └── SuccessModal.tsx    # Success confirmation
└── pages/
    ├── LandingPage.tsx     # Landing page
    └── TopUpPage.tsx       # Top-up flow page
```

## 🚀 การใช้งาน

### 1. **ติดตั้ง Dependencies**
```bash
npm install
```

### 2. **เรียกใช้ Dev Server**
```bash
npm run dev
```

### 3. **Build สำหรับ Production**
```bash
npm run build
```

### 4. **Preview Production Build**
```bash
npm run preview
```

## 🎯 Flow ของการเติมเงิน

### **Step 1: ตรวจสอบข้อมูลผู้เล่น**
1. ผู้ใช้กรอก Player ID
2. เลือก Server (ถ้ามี)
3. คลิก "ตรวจสอบ"
4. ระบบตรวจสอบและแสดงชื่อตัวละคร
5. คลิก "ถัดไป" เพื่อไปขั้นตอนถัดไป

### **Step 2: เลือกแพ็กเกจ**
1. เลือกแพ็กเกจ Diamond ที่ต้องการ
2. แสดงราคาและส่วนลด
3. คลิก "ถัดไป" เพื่อไปขั้นตอนชำระเงิน

### **Step 3: ชำระเงิน**
1. (ตัวเลือก) ใช้โค้ดโปรโมชั่น
2. เลือกวิธีการชำระเงิน
3. ตรวจสอบรายละเอียดคำสั่งซื้อ
4. คลิก "ยืนยันและชำระเงิน"
5. แสดง Success Modal พร้อมรายละเอียดคำสั่งซื้อ

## 💾 Mock Data

### **Player Data**
```typescript
{
  '12345': { nickname: 'Dragon_Slayer', level: 45 },
  '67890': { nickname: 'Phoenix_Fire', level: 32 },
  '11111': { nickname: 'Shadow_Knight', level: 58 },
  'test123': { nickname: 'Test_Player', level: 10 },
}
```

### **Promo Codes**
```typescript
{
  'WELCOME10': { discount: 10, type: 'percentage' },
  'SAVE50': { discount: 50, type: 'fixed' },
  'SUMMER20': { discount: 20, type: 'percentage' },
  'LUCKY100': { discount: 100, type: 'fixed' },
}
```

### **Game Packages**
| Package | Amount | Price | Discount | Bonus |
|---------|--------|-------|----------|-------|
| 100 Diamonds | 100 | ฿35 | - | - |
| 310 Diamonds | 310 | ฿99 | 10% | 31 pts |
| 520 Diamonds | 520 | ฿165 | 13% | 52 pts |
| 1,060 Diamonds | 1,060 | ฿330 | 6% | 106 pts |
| 2,180 Diamonds | 2,180 | ฿660 | 12% | 218 pts |
| 5,600 Diamonds | 5,600 | ฿1,650 | 13% | 560 pts |

## 🛠️ Technologies Used

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **UI Components**: shadcn/ui + Radix UI
- **Form Management**: React Hook Form
- **Icons**: Lucide React
- **Animations**: Framer Motion, Tailwind CSS

## 📱 Responsive Design

- ✓ Mobile-first approach
- ✓ Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- ✓ Touch-friendly buttons และ inputs
- ✓ Optimized for all screen sizes

## 🎨 Design System

### **Color Palette**
- **Primary**: Cyan (#06B6D4)
- **Secondary**: Blue (#3B82F6)
- **Accent**: Purple (#A855F7)
- **Background**: Slate (#0F172A - #1E293B)
- **Success**: Green (#16A34A)
- **Error**: Red (#DC2626)

### **Typography**
- **Headings**: Bold, Large sizes
- **Body**: Regular, Medium sizes
- **Labels**: Semibold, Small sizes

### **Spacing**
- Base unit: 4px
- Padding: 4px, 8px, 12px, 16px, 24px, 32px
- Gap: 4px, 8px, 12px, 16px, 24px

## 🔐 Security Features

- ✓ Input validation
- ✓ Error handling
- ✓ SSL encryption (production)
- ✓ Data masking for sensitive information
- ✓ CSRF protection (production)

## 📊 Performance

- ✓ Code splitting
- ✓ Lazy loading
- ✓ Image optimization
- ✓ CSS minification
- ✓ Tree shaking

## 🧪 Testing

### **Unit Tests**
```bash
npm run test
```

### **Watch Mode**
```bash
npm run test:watch
```

## 🐛 Troubleshooting

### **Dev Server Issues**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf .vite
npm run dev
```

### **Build Issues**
```bash
npm run build -- --force
```

## 📝 API Integration

### **Player Validation API**
```typescript
POST /api/players/validate
{
  playerId: string
  server?: string
}

Response:
{
  success: boolean
  nickname?: string
  level?: number
  message?: string
}
```

### **Promo Code Validation API**
```typescript
POST /api/promo/validate
{
  code: string
}

Response:
{
  valid: boolean
  discount?: number
  type?: 'percentage' | 'fixed'
  message?: string
}
```

### **Payment Processing API**
```typescript
POST /api/payments/process
{
  orderId: string
  playerId: string
  packageId: string
  paymentMethod: string
  amount: number
}

Response:
{
  success: boolean
  transactionId?: string
  status?: string
  message?: string
}
```

## 🚀 Deployment

### **Deploy to Vercel**
```bash
npm install -g vercel
vercel
```

### **Deploy to Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📞 Support

- **Email**: support@cyberpay.com
- **Phone**: +66 81-234-5678
- **Hours**: 24/7

## 📄 License

MIT License - Free to use and modify

## 👨‍💻 Development

### **Code Style**
- ESLint configuration included
- Prettier formatting
- TypeScript strict mode

### **Git Workflow**
```bash
# Create feature branch
git checkout -b feature/your-feature

# Commit changes
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/your-feature
```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide)

## 🤝 Contributing

Contributions are welcome! Please follow the code style and submit pull requests.

## 📈 Future Enhancements

- [ ] Multi-language support (EN, TH, ZH)
- [ ] Dark/Light theme toggle
- [ ] Order history page
- [ ] User account management
- [ ] Admin dashboard
- [ ] Analytics integration
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Loyalty program
- [ ] Referral system

---

**Last Updated**: February 2026
**Version**: 1.0.0
