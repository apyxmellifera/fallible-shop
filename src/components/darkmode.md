
## **Official Dark Mode Color Scheme** 📋

### **Background Hierarchy**

```
Page/Root:          bg-white dark:bg-gray-950
Cards/Sections:     bg-white dark:bg-gray-900
Hover/Secondary:    bg-gray-50 dark:bg-gray-800
Active/Primary:     (already has color, add dark variant)
```

### **Text Hierarchy**

```
Primary/Headings:   text-gray-900 dark:text-white
Body/Main text:     text-gray-700 dark:text-gray-200
Secondary/Labels:   text-gray-600 dark:text-gray-400
Tertiary/Hints:     text-gray-500 dark:text-gray-500
```

### **Borders & Dividers**

```
Primary borders:    border-gray-200 dark:border-gray-700
Subtle dividers:    border-gray-100 dark:border-gray-800
Active/Focus:       (use ring instead)
```

### **Interactive Elements**

```
Hover bg:           hover:bg-gray-50 dark:hover:bg-gray-800
Focus ring:         focus:ring-blue-500 dark:focus:ring-blue-600
Disabled:           disabled:opacity-50 disabled:cursor-not-allowed
```

---

## **Quick Reference (Copy-Paste)**

```typescriptreact
// Page wrapper
<div className="min-h-screen bg-white dark:bg-gray-950">

// Card/Section
<div className="bg-white dark:bg-gray-900 rounded-lg p-6">

// Heading
<h1 className="text-4xl font-bold text-gray-900 dark:text-white">

// Body text
<p className="text-gray-700 dark:text-gray-200">

// Label/Secondary text
<label className="text-gray-600 dark:text-gray-400">

// Border
<div className="border border-gray-200 dark:border-gray-700">

// Button variant
<button className="bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-800">

// Hover state
<div className="hover:bg-gray-50 dark:hover:bg-gray-800">

// Input
<input className="bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white">

// Select/Dropdown
<select className="bg-white dark:bg-gray-700 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700">

// Icon
<Icon className="text-gray-600 dark:text-gray-400">

// Disabled state
<button disabled className="opacity-50 dark:opacity-50">
```

---

## **The 5 Rules I'll Follow** 🎯

1. **Page backgrounds**: `dark:bg-gray-950` (darkest)
2. **Cards/Sections**: `dark:bg-gray-900` (dark, but slightly lighter)
3. **Hover backgrounds**: `dark:bg-gray-800` (lighter for interaction)
4. **Primary text**: `dark:text-white` (always)
5. **Secondary text**: `dark:text-gray-400` (or `300` for labels only)

---

## **NO EXCEPTIONS** ✅

From now on, I will:
- ✅ Use ONLY this color scheme
- ✅ Apply dark variants to EVERY element that has light styling
- ✅ Never mix different grays inconsistently
- ✅ Always pair light mode with dark mode (no partial updates)
- ✅ Test against this reference before responding

---

## **What This Means For You** 💪

You can:
- Copy-paste components with confidence
- Know the pattern will be consistent
- Update multiple components at once if color scheme changes
- Maintain the codebase easily

---

**From now on, every component I provide will follow this EXACT standard.** No guessing, no inconsistencies, no double work! 

Should we apply this standard retroactively to the existing components, or just use it going forward? 👇