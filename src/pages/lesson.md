
## **FRONT-END ARCHITECTURE PARADIGM** 

### **Core Philosophy**

The goal of architecture is **NOT** to make code clever.

The goal is to make code easy to:
- ✅ Understand
- ✅ Change
- ✅ Test
- ✅ Extend
- ✅ Delete

**Every architectural decision should reduce future complexity, not increase it.**

---

## **1️⃣ DESIGN PRINCIPLES**

### **Single Responsibility**
Every module has ONE clear purpose.
```
ShippingForm → Collects shipping info
formatCurrency() → Formats money
cartStore → Manages cart state
```

### **Organize by Feature (Not Type)**
```
features/auth/      ← Auth logic lives here
features/cart/      ← Cart logic lives here
features/payment/   ← Payment logic lives here
```
NOT by type:
```
❌ components/
❌ utils/
❌ helpers/
```

### **Ownership**
Every file has exactly ONE owner.
```
Shipping methods → shipping/ owns it
Payment methods → payment/ owns it
Cart calculations → cart/ owns it
```

### **Dependencies Flow Inward**
```
✅ Allowed:
Pages → Features → Shared → Core

❌ NOT Allowed:
Shipping → Payment (features shouldn't talk)
Shared → Shipping (reverse dependency)
```

---

## **2️⃣ FOLDER STRUCTURE**

```
src/
├── app/              # Bootstrap, providers, routing
├── components/       # Truly shared UI (Button, Input, Card)
├── config/           # App config (API_URL, APP_NAME)
├── features/         # Business features
├── hooks/            # Shared hooks
├── layouts/          # Page layouts
├── lib/              # API client, utilities
├── pages/            # Page components
├── routes/           # Route configuration
├── shared/           # Shared types, constants, utils
├── styles/           # Global styles
├── types/            # Shared types only
└── utils/            # Pure utilities
```

---

## **3️⃣ FEATURE STRUCTURE**

Each feature owns everything related to it:

```
features/shipping/
├── components/       # ShippingForm, ShippingMethodSelector
├── hooks/            # useShipping, etc.
├── services/         # API calls
├── store.ts          # Zustand store (if needed)
├── types.ts          # Feature-specific types
├── constants.ts      # Feature-specific config
├── validation.ts     # Zod schemas
├── utils.ts          # Feature utilities
└── index.ts          # Public API (barrel export)
```

**Only create folders that are actually needed. Never create empty folders.**

---

## **4️⃣ COMPONENTS**

**Components describe UI. They should NOT contain business logic.**

```typescript
// ❌ BAD - Business logic in component
const ShippingForm = () => {
  if (subtotal > 50 && country === "US") {
    // Calculate shipping
  }
}

// ✅ GOOD - Business logic in hook
const ShippingForm = () => {
  const { qualifiesForFreeShipping } = useShipping()
  
  if (qualifiesForFreeShipping) {
    // Show free shipping
  }
}
```

**Business rules belong in:**
- hooks
- services
- utilities
- stores

---

## **5️⃣ HARDCODE vs SOFTCODE**

### **HARDCODE (UI Layer)**
```typescript
<h1>Welcome Back</h1>
className="min-h-screen py-8"
<ShippingForm />
<Button variant="primary">Continue</Button>
```

### **SOFTCODE (Business Layer)**
```typescript
// Features/config/constants.ts
export const SHIPPING_THRESHOLD = 50
export const TAX_RATE = 0.08
export const PAYMENT_METHODS = ['card', 'paypal', 'cod']

// Used in logic:
if (subtotal >= SHIPPING_THRESHOLD) {...}
```

---

## **6️⃣ CONSTANTS: OWNERSHIP MODEL**

```
Ask: "WHO OWNS THIS?"

features/auth/constants.ts
├── SESSION_TIMEOUT
├── MIN_PASSWORD_LENGTH
└── AUTH_MESSAGES

features/cart/constants.ts
├── MAX_CART_QUANTITY
├── SHIPPING_THRESHOLD
└── TAX_RATE

features/payment/constants.ts
└── PAYMENT_METHODS

config/app.ts
├── APP_NAME
├── CURRENCY_SYMBOL
└── API_TIMEOUT

shared/constants/storage.ts
└── STORAGE_KEYS  (truly universal)
```

**Never create monolithic constants files.**

---

## **7️⃣ TYPES: FOLLOW OWNERSHIP**

```
Feature-specific types:
features/auth/types.ts
features/cart/types.ts
features/orders/types.ts

Shared types (used by 2+ features):
types/common.types.ts
├── ID
├── Address
├── Product
└── Image
```

---

## **8️⃣ SHARED CODE RULE**

A module becomes shared ONLY when:

```
✅ Actually duplicated (not imaginary duplication)
✅ Stable (not changing)
✅ Generic (works for multiple features)

❌ DON'T move code to shared just because it MIGHT be reused
```

**Apply YAGNI: "You Aren't Gonna Need It"**

---

## **9️⃣ BARREL EXPORTS (Public API)**

Each feature exposes a clean public API:

```typescript
// features/shipping/index.ts
export * from './components'
export * from './hooks'
export type * from './types'
export { SHIPPING_METHODS } from './constants'

// Usage:
import { ShippingForm } from '@/features/shipping'
```

NOT:
```typescript
import { ShippingForm } from '@/features/shipping/components/ShippingForm'
```

---

## **🔟 BUSINESS RULES: Named, Not Magic**

```typescript
// ❌ BAD - Magic numbers
if (subtotal >= 50) {
  shipping = 0
}

// ✅ GOOD - Named business rules
const FREE_SHIPPING_THRESHOLD = 50

if (subtotal >= FREE_SHIPPING_THRESHOLD) {
  shipping = 0
}

// ✅ EVEN BETTER - Named functions
if (qualifiesForFreeShipping(cart)) {
  shipping = 0
}
```

**Business rules deserve names.**

---

## **1️⃣1️⃣ UTILITIES**

Utilities should be:
- Pure (no side effects)
- Reusable (not tied to React)
- Independent (no dependencies)

```typescript
// ✅ GOOD
formatCurrency(amount)
formatDate(date)
debounce(fn, ms)
calculateTax(subtotal)

// ❌ BAD
handleData()
process()
helper()
utils()
```

---

## **1️⃣2️⃣ HOOKS**

Hooks coordinate behavior. They are allowed to:
- Call APIs
- Access stores
- Combine logic

They should NOT render UI.

```typescript
// ✅ GOOD
const useCart = () => {
  const { items, addItem } = useCartStore()
  return { items, addItem }
}

// ❌ BAD
const useCart = () => {
  return <CartComponent />  // Don't render!
}
```

---

## **1️⃣3️⃣ SERVICES**

Services communicate with external systems:

```typescript
// features/shipping/services.ts
export const fetchShippingMethods = async () => { ... }
export const updateShippingAddress = async (address) => { ... }
```

Services contain networking logic ONLY.

---

## **1️⃣4️⃣ STORES (Zustand)**

Stores own application state:

```typescript
// features/cart/store.ts
const useCartStore = create((set, get) => ({
  items: [],        // State
  addItem: () => {...},  // Actions
  getTotal: () => {...}, // Selectors
}))
```

Stores expose state, actions, and selectors.
Components consume stores.
Stores never render UI.

---

## **1️⃣5️⃣ VALIDATION**

Validation belongs beside the feature:

```
features/auth/validation.ts
├── loginSchema
├── signupSchema
└── resetPasswordSchema

features/checkout/validation.ts
└── shippingSchema

Used in components:
const { register } = useForm({
  resolver: zodResolver(loginSchema)
})
```

---

## **1️⃣6️⃣ NAMING CONVENTION**

Prefer names that explain intent:

```
✅ calculateTax()
✅ formatCurrency()
✅ submitOrder()
✅ qualifiesForFreeShipping()
✅ validateShippingAddress()

❌ handleData()
❌ process()
❌ helper()
❌ utils()
❌ foo()
```

---

## **1️⃣7️⃣ COMPONENT COMPOSITION**

Break large components into smaller, focused ones:

```
❌ BEFORE:
CheckoutPage (300+ lines)

✅ AFTER:
CheckoutPage (orchestrator)
├── ShippingStep (80 lines)
├── PaymentStep (60 lines)
└── ReviewStep (70 lines)
```

Each component:
- Has ONE responsibility
- Accepts props
- Calls callbacks
- Is testable independently

---

Don't refactor for symmetry; refactor for clarity.

It's okay if:

shipping/
├── components/
├── constants.ts
├── validation.ts
└── index.ts

and

products/
├── components/
├── hooks/
├── services/
├── store/
├── constants.ts
├── types.ts
├── utils.ts
└── index.ts

look different.
The shipping feature simply doesn't need everything the products feature needs. Good architecture reflects the complexity of each domain instead of forcing every feature into the same mold.

## **1️⃣8️⃣ GROWTH RULE**

Do NOT design for imaginary complexity.

```
When duplication appears → Refactor
When features grow → Split
When requirements change → Adapt

Architecture should EVOLVE with the application
```

---

## **1️⃣9️⃣ CODE REVIEW CHECKLIST**

Before committing, ask:

```
□ Does this file have ONE responsibility?
□ Does it belong in the correct feature?
□ Am I exposing only what should be public?
□ Is any business rule hidden as a magic number?
□ Can this be understood without opening 5 files?
□ Is there unnecessary abstraction?
□ Am I solving today's problem (not tomorrow's)?
```

---

## **2️⃣0️⃣ GUIDING PRINCIPLE**

> **Optimize for the next developer, even if that's you 6 months from now.**

---

## **2️⃣1️⃣ PERSONAL RULE **

> **Prefer BORING architecture over CLEVER architecture.**
>
> If you need to explain a pattern for 5 minutes before someone understands it, it's probably too clever.
>
> A feature folder, a well-named function, and a clear public API will outlast fashionable patterns.
>

---