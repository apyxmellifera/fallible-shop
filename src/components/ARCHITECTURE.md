# Component Architecture Strategy

## Hierarchy (From Low to High Level)

### Level 1: Base UI Components (Primitive)
Used directly in forms and basic layouts
- Button.tsx
- Input.tsx
- Card.tsx
- Spinner.tsx

### Level 2: Specialized Components (Reusable)
Built on Level 1, used across multiple sections
- AdminTable.tsx (uses Card, Button)
- AdminFilters.tsx (uses Input, Button)
- ProductForm.tsx (uses Input, Button)
- CustomerForm.tsx (uses Input, Button)
- SettingsForm.tsx (uses Input, Button)

### Level 3: Modal Components (Wrapper)
Specialized modals for specific use cases
- AdminModal.tsx (uses Modal)
- ConfirmationModal.tsx (uses Modal)

### Level 4: Page Components
Combine Level 2 & 3
- AdminOrdersPage.tsx
- AdminProductsPage.tsx
- etc.

## ✅ DO
- Extend existing components instead of creating new ones
- Use composition over creation
- Build reusable wrappers around base components
- Keep components focused and single-purpose

## ❌ DON'T
- Create UI components you don't use
- Duplicate component logic
- Use window.confirm(), alert(), etc.
- Use inline modals when you have ConfirmationModal

## Reusability Metrics
- Button: 50+ uses ✅
- Input: 30+ uses ✅
- Card: 40+ uses ✅
- AdminTable: 3 uses ✅
- AdminFilters: 3 uses ✅
- AdminModal: 5+ uses ✅
- ConfirmationModal: 2+ uses ✅
