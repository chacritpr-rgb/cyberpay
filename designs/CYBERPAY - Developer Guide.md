# CYBERPAY - Developer Guide

## 📚 Table of Contents
1. [Project Setup](#project-setup)
2. [Architecture](#architecture)
3. [Components](#components)
4. [Hooks](#hooks)
5. [Utilities](#utilities)
6. [API Integration](#api-integration)
7. [State Management](#state-management)
8. [Styling](#styling)
9. [Testing](#testing)
10. [Deployment](#deployment)

---

## 🚀 Project Setup

### Prerequisites
- Node.js >= 16.0.0
- npm >= 8.0.0 or yarn >= 3.0.0
- Git

### Installation
```bash
# Clone repository
git clone <repository-url>
cd cyberpay

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables
Create `.env` file in root directory:
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=CYBERPAY
VITE_APP_VERSION=1.0.0
```

---

## 🏗️ Architecture

### Project Structure
```
src/
├── main.tsx                 # Entry point
├── App.tsx                  # Root component
├── index.css                # Global styles
├── types/
│   └── index.ts            # TypeScript types
├── utils/
│   ├── mockData.ts         # Mock data
│   ├── helpers.ts          # Utility functions
│   └── constants.ts        # Constants
├── hooks/
│   ├── useTopUp.ts         # Top-up state management
│   ├── useApi.ts           # API calls
│   └── useLocalStorage.ts  # Local storage
├── components/
│   ├── common/             # Reusable components
│   ├── forms/              # Form components
│   ├── modals/             # Modal components
│   └── layout/             # Layout components
└── pages/
    ├── LandingPage.tsx     # Landing page
    └── TopUpPage.tsx       # Top-up flow
```

### Design Patterns
- **Component Composition**: Small, reusable components
- **Custom Hooks**: Encapsulate business logic
- **Context API**: Global state management
- **TypeScript**: Type safety

---

## 🧩 Components

### Component Structure
```typescript
interface ComponentProps {
  // Required props
  data: DataType;
  onAction: (value: any) => void;
  
  // Optional props
  disabled?: boolean;
  className?: string;
}

export const Component: React.FC<ComponentProps> = ({
  data,
  onAction,
  disabled = false,
  className = '',
}) => {
  return (
    <div className={className}>
      {/* Component content */}
    </div>
  );
};
```

### Component List

#### Layout Components
- **Header**: Navigation header
- **Footer**: Footer with links
- **StepIndicator**: Progress indicator

#### Form Components
- **PlayerInfoForm**: Player validation form
- **PackageSelection**: Package selection grid
- **PaymentMethodSelection**: Payment method selection
- **PromoCodeInput**: Promo code input

#### Modal Components
- **SuccessModal**: Success confirmation

#### Page Components
- **LandingPage**: Landing page with features
- **TopUpPage**: Top-up flow page

---

## 🎣 Hooks

### useTopUp Hook
Main hook for managing top-up flow state.

```typescript
const {
  // State
  currentStep,
  playerInfo,
  selectedPackage,
  selectedPaymentMethod,
  promoCode,
  promoDiscount,
  promoType,
  isValidatingPlayer,
  isValidatingPromo,
  playerValidationError,
  promoValidationError,
  order,
  finalPrice,
  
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
} = useTopUp();
```

### Custom Hook Template
```typescript
import { useState, useCallback } from 'react';

export const useCustomHook = () => {
  const [state, setState] = useState<StateType>(initialState);

  const action = useCallback(() => {
    // Action logic
  }, []);

  return {
    state,
    action,
  };
};
```

---

## 🛠️ Utilities

### Helper Functions

#### Validation
```typescript
// Validate player ID
validatePlayerId(playerId: string, server?: string): Promise<ValidationResponse>

// Validate promo code
validatePromoCode(code: string): Promise<PromoValidationResponse>

// Validate email
validateEmail(email: string): boolean

// Validate phone number
validatePhoneNumber(phone: string): boolean
```

#### Formatting
```typescript
// Format currency
formatCurrency(amount: number, currency?: string): string

// Format Thai Baht
formatBaht(amount: number): string

// Format Thai date
formatThaiDate(date: Date): string

// Mask sensitive data
maskSensitiveData(data: string, showChars?: number): string
```

#### Calculation
```typescript
// Calculate final price with discount
calculateFinalPrice(
  basePrice: number,
  discountType?: 'percentage' | 'fixed',
  discountValue?: number
): number

// Generate order ID
generateOrderId(): string
```

#### Other
```typescript
// Debounce function
debounce<T>(func: T, delay: number): (...args: Parameters<T>) => void

// Check if value is empty
isEmpty(value: any): boolean
```

---

## 🔌 API Integration

### API Service Structure
```typescript
// src/services/api.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

// Add request interceptor
apiClient.interceptors.request.use((config) => {
  // Add auth token, etc.
  return config;
});

// Add response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);

export default apiClient;
```

### API Endpoints

#### Player Validation
```typescript
POST /api/players/validate
Request: {
  playerId: string
  server?: string
}
Response: {
  success: boolean
  nickname?: string
  level?: number
  message?: string
}
```

#### Promo Code Validation
```typescript
POST /api/promo/validate
Request: {
  code: string
}
Response: {
  valid: boolean
  discount?: number
  type?: 'percentage' | 'fixed'
  message?: string
}
```

#### Payment Processing
```typescript
POST /api/payments/process
Request: {
  orderId: string
  playerId: string
  packageId: string
  paymentMethod: string
  amount: number
}
Response: {
  success: boolean
  transactionId?: string
  status?: string
  message?: string
}
```

#### Order History
```typescript
GET /api/orders
Query: {
  playerId?: string
  limit?: number
  offset?: number
}
Response: {
  success: boolean
  data: Order[]
  total: number
}
```

---

## 🗂️ State Management

### useTopUp Hook State
```typescript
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
```

### State Update Pattern
```typescript
setState((prev) => ({
  ...prev,
  field: newValue,
}));
```

### Context API (Optional)
```typescript
// src/context/TopUpContext.tsx
import { createContext, useContext } from 'react';

interface TopUpContextType {
  // State and actions
}

const TopUpContext = createContext<TopUpContextType | undefined>(undefined);

export const useTopUpContext = () => {
  const context = useContext(TopUpContext);
  if (!context) {
    throw new Error('useTopUpContext must be used within TopUpProvider');
  }
  return context;
};

export const TopUpProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Provider implementation
  return (
    <TopUpContext.Provider value={value}>
      {children}
    </TopUpContext.Provider>
  );
};
```

---

## 🎨 Styling

### Tailwind CSS Configuration
```javascript
// tailwind.config.ts
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#06B6D4',
        secondary: '#3B82F6',
        accent: '#A855F7',
      },
    },
  },
  plugins: [],
}
```

### CSS Classes Pattern
```typescript
// Utility function for conditional classes
import clsx from 'clsx';

const buttonClass = clsx(
  'px-4 py-2 rounded-lg font-semibold transition',
  {
    'bg-blue-600 text-white': variant === 'primary',
    'bg-gray-200 text-gray-800': variant === 'secondary',
    'opacity-50 cursor-not-allowed': disabled,
  }
);
```

### Animation Examples
```css
/* Gradient animation */
@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.gradient-btn {
  background: linear-gradient(90deg, #00d4ff, #7c3aed, #00d4ff);
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}
```

---

## 🧪 Testing

### Unit Testing with Vitest
```typescript
// src/utils/__tests__/helpers.test.ts
import { describe, it, expect } from 'vitest';
import { formatBaht, calculateFinalPrice } from '../helpers';

describe('helpers', () => {
  describe('formatBaht', () => {
    it('should format number as Thai Baht', () => {
      expect(formatBaht(100)).toBe('฿100.00');
    });
  });

  describe('calculateFinalPrice', () => {
    it('should calculate percentage discount', () => {
      expect(calculateFinalPrice(100, 'percentage', 10)).toBe(90);
    });

    it('should calculate fixed discount', () => {
      expect(calculateFinalPrice(100, 'fixed', 20)).toBe(80);
    });
  });
});
```

### Running Tests
```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test -- --coverage
```

---

## 📦 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Environment Variables for Production
```env
VITE_API_BASE_URL=https://api.cyberpay.com
VITE_APP_NAME=CYBERPAY
VITE_APP_VERSION=1.0.0
VITE_SENTRY_DSN=https://...
```

### Performance Optimization
- Code splitting
- Lazy loading
- Image optimization
- CSS minification
- Tree shaking

---

## 🔐 Security Best Practices

### Input Validation
```typescript
// Always validate user input
const validateInput = (input: string): boolean => {
  if (!input || input.trim().length === 0) {
    return false;
  }
  return true;
};
```

### XSS Prevention
```typescript
// Use React's built-in XSS protection
// Avoid using dangerouslySetInnerHTML
<div>{userInput}</div> // Safe
<div dangerouslySetInnerHTML={{ __html: userInput }} /> // Unsafe
```

### CSRF Protection
```typescript
// Include CSRF token in requests
const headers = {
  'X-CSRF-Token': csrfToken,
};
```

### Data Masking
```typescript
// Mask sensitive data
const maskedCardNumber = maskSensitiveData(cardNumber, 4);
// Output: ****1234
```

---

## 📝 Code Style Guide

### Naming Conventions
```typescript
// Components: PascalCase
const MyComponent = () => {};

// Functions: camelCase
const myFunction = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// Types: PascalCase
interface MyInterface {}
type MyType = string | number;
```

### File Organization
```typescript
// 1. Imports
import React from 'react';
import { useEffect } from 'react';

// 2. Types
interface Props {}

// 3. Component
export const MyComponent: React.FC<Props> = () => {
  return <div />;
};
```

---

## 🐛 Debugging

### Browser DevTools
- React DevTools extension
- Redux DevTools (if using Redux)
- Network tab for API calls

### Console Logging
```typescript
// Use console for debugging
console.log('Debug message', variable);
console.error('Error message', error);
console.warn('Warning message');
```

### Error Handling
```typescript
try {
  // Code that might throw
} catch (error) {
  console.error('Error:', error);
  // Handle error
}
```

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide)
- [Vitest Documentation](https://vitest.dev)

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/name`
2. Commit changes: `git commit -m "feat: add feature"`
3. Push to remote: `git push origin feature/name`
4. Create pull request

---

**Last Updated**: February 2026
**Version**: 1.0.0
