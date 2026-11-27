# Refactoring a Production Application

## Philosophy

Refactoring is **improving the internal structure of software without changing its external behavior**.

The goal is **maintainability, scalability, readability, and simplicity**, while ensuring the application continues to work throughout the process.

> A production application should remain buildable, testable, and deployable after every refactoring step.

---

# Core Principles

- Refactor in **small, incremental steps**.
- Keep the application working after every change.
- Never mix refactoring with new feature development.
- Move one concern at a time.
- Commit frequently.
- Delete old code only after the new implementation has been verified.

---

# Production Refactoring Workflow

Current Implementation
↓
Create the new structure
↓
Move one feature/component
↓
Update imports
↓
Build & test
↓
Delete old implementation
↓
Commit
↓
Repeat

Never perform a massive rewrite all at once.

---

# Step 1 — Understand Before Changing

Before moving anything, understand:

- What does this module do?
- Who owns it?
- Who depends on it?
- Is it shared?
- Is it feature-specific?

Never refactor code you don't understand.

---

# Step 2 — Create the Target Structure

Don't delete the old structure first.

Example:

Before

```
src/components/admin/
```

Create

```
src/features/admin/components/
```

first.

---

# Step 3 — Move One Piece

Move only one logical unit.

Examples

- Admin Sidebar
- Shipping Form
- Payment Service
- Cart Store

Avoid moving multiple unrelated modules together.

---

# Step 4 — Update Imports

Fix imports immediately.

Example

Before

```ts
import AdminSidebar from '@/components/admin/AdminSidebar'
```

After

```ts
import AdminSidebar from '@/features/admin/components/AdminSidebar'
```

Never leave broken imports for later.

---

# Step 5 — Verify Everything

After every move:

- Project builds
- No TypeScript errors
- No ESLint errors
- Application runs
- Feature behaves correctly

If something breaks, fix it before continuing.

---

# Step 6 — Delete Old Code

Only delete old files after:

- all imports have been updated
- everything compiles
- the application behaves correctly

Never keep duplicate implementations.

---

# Step 7 — Commit

Commit one logical change.

Good examples

```
refactor(admin): move admin UI into feature module

refactor(shipping): organize shipping feature

refactor(routes): separate admin routes
```

Bad example

```
updated project
```

Each commit should represent one meaningful architectural improvement.

---

# Refactor by Vertical Slice

Instead of refactoring the whole project at once:

```
Shipping
↓
Payment
↓
Cart
↓
Checkout
↓
Orders
↓
Products
↓
Authentication
↓
Admin
```

Complete one feature before moving to the next.

---

# Keep the Application Working

A production application should never remain broken during refactoring.

After every commit:

✅ Builds

✅ Runs

✅ Can be deployed

This allows bug fixes or hotfixes to be merged at any time.

---

# Architecture Questions

For every file, ask:

## Who owns this?

Examples

```
Button
→ Shared UI

ShippingMethodSelector
→ Shipping Feature

AdminSidebar
→ Admin Feature

buildRoute()
→ Routing

OrderService
→ Orders Feature
```

Ownership determines location.

---

# Shared vs Feature

Ask:

> Can another feature reasonably reuse this?

YES

```
shared/
components/
```

NO

```
features/<feature>/
```

Do not create shared code "just in case."

---

# Pages

Pages are orchestrators.

Responsibilities

- Assemble features
- Define page layout
- Coordinate user flow

Pages should NOT contain:

- Business logic
- API calls
- Validation rules
- Complex calculations

---

# Features

Each feature owns its business logic.

Example

```
features/
└── shipping/
    ├── components/
    ├── hooks/
    ├── services/
    ├── store/
    ├── validation.ts
    ├── constants.ts
    ├── types.ts
    └── index.ts
```

Everything related to Shipping stays inside Shipping.

---

# Shared Code

Shared means genuinely shared.

Examples

```
Button

Input

Modal

Spinner

Card

Table
```

Not

```
AdminSidebar

ShippingForm

CheckoutSummary
```

Those belong to features.

---

# Route Refactoring

Keep routing separate from business features.

Example

```
routes/
├── AppRouter.tsx
├── AuthRoutes.tsx
├── CustomerRoutes.tsx
├── AdminRoutes.tsx
├── ProtectedRoute.tsx
├── paths.ts
└── buildRoute.ts
```

Routes own navigation.

Features own business functionality.

---

# Refactoring Checklist

For every module:

- Understand ownership
- Create destination
- Move code
- Update imports
- Run project
- Verify behavior
- Delete old code
- Commit

Repeat.

---

# Things to Avoid

❌ Massive rewrites

❌ Mixing refactoring with feature development

❌ Moving files without understanding them

❌ Duplicate implementations

❌ Huge commits

❌ Broken builds

❌ Dead code

---

# Golden Rule

> The application should work after every commit.

If every commit is:

- Buildable
- Testable
- Deployable

then the refactor is safe.

---

# Mindset

Refactoring is not about changing code.

It is about improving software design while preserving behavior.

Good refactoring makes the next feature easier to build.

Every refactor should increase:

- Readability
- Maintainability
- Scalability
- Consistency
- Developer productivity

without changing what the user experiences.