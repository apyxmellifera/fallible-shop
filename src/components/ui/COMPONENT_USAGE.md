# UI Component Usage Guide

## ✅ ACTIVELY USED COMPONENTS
- Button.tsx - Used everywhere
- Input.tsx - Forms and search
- Card.tsx - Cards and containers
- Modal.tsx - Base modal (used via AdminModal wrapper)
- Spinner.tsx - Loading states

## 🔄 REUSABLE WRAPPERS (High-level abstractions)
- AdminModal.tsx - Admin-specific modal
- ConfirmationModal.tsx - Confirmations

## ❌ UNUSED COMPONENTS (Consider removing or implement)
- Alert.tsx - Can use Card + inline styling instead
- Badge.tsx - Can use inline spans with tailwind
- Checkbox.tsx - Using native <input type="checkbox">
- Dropdown.tsx - Using native <select>
- Radio.tsx - Using native <input type="radio">
- Select.tsx - Using native <select>
- Tab.tsx - Using native buttons with conditional rendering
- Textarea.tsx - Using native <textarea>
- Tooltip.tsx - Not implemented in design

## 🎯 RECOMMENDATION
Remove unused components and rely on:
1. Native HTML elements + Tailwind styling
2. High-level reusable components (AdminModal, ConfirmationModal)
3. Custom components only when truly needed