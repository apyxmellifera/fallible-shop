**Excellent mindset!** 🎯 This is how professionals build maintainable code. Let's do this systematically!

---

## **Step 1: Create Barrel Export (utils/index.ts)**

First, make all utilities accessible from one place:

```typescript
// src/utils/index.ts

// Constants
export * from './constants'

// Formatters
export { formatCurrency } from './formatCurrency'
export { formatDate } from './formatDate'

// Helpers
export { getPaymentMethodLabel } from './helpers'

// Validators
export * from './validators'
```

Now you can import like:
```typescript
import { formatCurrency, PAYMENT_METHODS, ORDER_STATUS } from '@/utils'
```

Instead of:
```typescript
import { formatCurrency } from '@/utils/formatCurrency'
import { PAYMENT_METHODS } from '@/utils/constants'
```

---

## **Step 2: Audit - Find Where Constants Should Be Used**

Let me guide you through the codebase systematically. Create a checklist:

### **CURRENCY_SYMBOL & CURRENCY_CODE**

**Current usage**: Nowhere!

**Should be used in:**
- OrderConfirmationPage (all `$` symbols) ✅
- CartSummary (all `$` symbols)
- ProductCard (price display)
- Orders page (all prices)

**Example fix:**

```typescript
// ❌ BEFORE:
<span className="text-sm font-medium text-gray-900">${order.subtotal.toFixed(2)}</span>

// ✅ AFTER:
import { CURRENCY_SYMBOL, formatCurrency } from '@/utils'

<span className="text-sm font-medium text-gray-900">
  {CURRENCY_SYMBOL}{order.subtotal.toFixed(2)}
</span>

// Even better - use formatter:
<span className="text-sm font-medium text-gray-900">
  {formatCurrency(order.subtotal)}
</span>
```

---

### **ORDER_STATUS**

**Current usage**: Hardcoded strings like `'pending'`, `'processing'`, etc.

**Should be used in:**
- OrderConfirmationPage (`order.status`)
- OrdersPage (filter by status)
- Admin pages (order status badges)

**Example fix:**

```typescript
// ❌ BEFORE:
if (yPos > 250) { ... }  // What's 250? Magic number!

// ✅ AFTER:
import { ORDER_STATUS } from '@/utils'

const canCancelOrder = order && 
  [ORDER_STATUS.PENDING, ORDER_STATUS.PROCESSING].includes(order.status)
```

---

### **PAYMENT_METHODS**

**Current usage**: Hardcoded `'card'`, `'paypal'`, `'cod'`

**Should be used in:**
- OrderConfirmationPage
- Checkout form
- Order types

**Example fix:**

```typescript
// ❌ BEFORE:
const getPaymentMethodLabel = (method: string) => {
  switch (method) {
    case 'card': return 'Credit/Debit Card'
    case 'paypal': return 'PayPal'
    case 'cod': return 'Cash on Delivery'
  }
}

// ✅ AFTER:
import { PAYMENT_METHODS } from '@/utils'

const getPaymentMethodLabel = (method: string) => {
  const labels: Record<string, string> = {
    [PAYMENT_METHODS.CREDIT_CARD]: 'Credit/Debit Card',
    [PAYMENT_METHODS.PAYPAL]: 'PayPal',
    [PAYMENT_METHODS.CASH_ON_DELIVERY]: 'Cash on Delivery',
  }
  return labels[method] || method
}
```

---

### **STORAGE_KEYS**

**Current usage**: Hardcoded `'orders'`, `'cart'`, `'wishlist'`

**Should be used in:**
- All localStorage calls
- useCart hook
- useWishlist hook
- Auth store

**Example fix:**

```typescript
// ❌ BEFORE (OrdersPage.tsx):
const orders = JSON.parse(localStorage.getItem('orders') || '[]')

// ✅ AFTER:
import { STORAGE_KEYS } from '@/utils'

const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]')
```

---

## **Step 3: Systematic Refactoring Plan**

Here's the order to refactor (easiest to hardest):

### **Priority 1: Quick Wins** ⭐
1. OrderConfirmationPage - replace `$` with `CURRENCY_SYMBOL`
2. All price displays - use `formatCurrency`
3. All dates - use `formatDate`

### **Priority 2: Status/Type Constants** ⭐⭐
4. OrdersPage - use `ORDER_STATUS` for filtering
5. OrderConfirmationPage - use `ORDER_STATUS` for checks
6. Admin pages - use `ORDER_STATUS` in badges

### **Priority 3: Storage Keys** ⭐⭐⭐
7. Find all `localStorage.getItem('...')` calls
8. Replace with `STORAGE_KEYS`

### **Priority 4: Payment Methods** ⭐⭐⭐
9. Checkout form
10. Order confirmation
11. Order types

---
Here's the refactored version:

## **Now Your Task:**

Find these files and apply the same pattern:

1. **OrdersPage.tsx** - Use `ORDER_STATUS`, `formatCurrency`, `formatDate`, `STORAGE_KEYS`
2. **CartPage.tsx** - Use `CURRENCY_SYMBOL`, `formatCurrency`, `STORAGE_KEYS`
3. **CartSummary.tsx** - Use `CURRENCY_SYMBOL`, `formatCurrency`
4. **ProductCard.tsx** - Use `CURRENCY_SYMBOL`, `formatCurrency`
5. **useCart hook** - Use `STORAGE_KEYS`
6. **useWishlist hook** - Use `STORAGE_KEYS`
7. **useAuth hook** - Use `STORAGE_KEYS`

---

## **Checklist Template:**

For each file:
```typescript
// ✅ IMPORTS
import { 
  formatCurrency, 
  formatDate, 
  CURRENCY_SYMBOL,
  STORAGE_KEYS,
  ORDER_STATUS,
  // others...
} from '@/utils'

// ✅ REPLACE ALL HARDCODED VALUES
// $ → CURRENCY_SYMBOL
// '2024-01-01' → formatDate()
// 'pending' → ORDER_STATUS.PENDING
// 'cart' → STORAGE_KEYS.CART
```

---

Next Files to Refactor:
After you test this, we'll do:

CartPage.tsx - uses $ and localStorage
CartSummary.tsx - displays prices
ProductCard.tsx - shows prices
Hooks (useCart, useWishlist, useAuth) - localStorage keys