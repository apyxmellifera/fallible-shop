No files were modified.

The main `index.css` inconsistency is that it defines a semantic styling system, but significant parts of the app bypass it—or reference utilities that it does not define.

1. `container-custom` is used widely but is not defined anywhere

**Severity: High**

It appears in shared layout and many pages, including:

- [Header.tsx](/C:/Users/USER/falli-shop/src/components/layouts/Header.tsx:70)
- [Footer.tsx](/C:/Users/USER/falli-shop/src/components/layouts/Footer.tsx:9)
- [ShopPage.tsx](/C:/Users/USER/falli-shop/src/pages/ShopPage.tsx:44)
- [CheckoutPage.tsx](/C:/Users/USER/falli-shop/src/pages/CheckoutPage.tsx:97)
- [CartPage.tsx](/C:/Users/USER/falli-shop/src/pages/CartPage.tsx:36)

But there is no `.container-custom` declaration in `index.css`, and the only other style files—`components.css` and `utilities.css`—are empty and are not imported.

Why it matters: these layouts likely lack their intended max-width, centering, and horizontal padding. It also makes page widths inconsistent because some pages add manual `max-w-*`, `mx-auto`, and padding while others rely on a nonexistent shared class.

2. Two classes used in JSX do not exist in `index.css`

**Severity: Medium**

[ReviewForm.tsx](/C:/Users/USER/falli-shop/src/features/reviews/components/ReviewForm.tsx:56) uses `focus-visible-ring`, and lines 70/113 use `input-text-error1`.

`index.css` defines `.input-text-error` at line 252, but not `.input-text-error1`; neither missing class is defined elsewhere.

Why it matters: review-form error feedback and keyboard focus styling diverge from the global form system. This looks like a stale rename/typo rather than an intentional local variation.

3. Semantic classes coexist with extensive hard-coded theme styling

**Severity: Medium**

`index.css` provides theme-aware semantic classes such as:

- `.page-background`
- `.text-primary`, `.text-secondary`, `.text-tertiary`
- `.border-primary`
- `.card-base`
- `.form-label`
- `.checkbox-base`, `.radio-base`

Most store-facing pages use them well, such as [CartPage.tsx](/C:/Users/USER/falli-shop/src/pages/CartPage.tsx:33) and [CheckoutPage.tsx](/C:/Users/USER/falli-shop/src/pages/CheckoutPage.tsx:97).

But auth pages bypass them with fixed light colors and incomplete dark styling:

- [LoginPage.tsx](/C:/Users/USER/falli-shop/src/pages/LoginPage.tsx:25)
- [SignupPage.tsx](/C:/Users/USER/falli-shop/src/pages/SignupPage.tsx:23)
- [ForgotPasswordPage.tsx](/C:/Users/USER/falli-shop/src/pages/ForgotPasswordPage.tsx:15)
- [ResetPasswordPage.tsx](/C:/Users/USER/falli-shop/src/pages/ResetPasswordPage.tsx:55)

For example, these use `bg-gray-50`, `text-gray-900`, and `text-gray-600` without corresponding dark variants, despite `index.css` establishing a dark-mode design system.

Why it matters: changing global text/surface tokens will not update these pages, and their dark-mode behavior will differ from cart, checkout, products, and profile flows.

4. Form styling is inconsistent despite reusable global form utilities

**Severity: Medium**

The global form utilities are available in `index.css`:

- `.form-label`
- `.input` / `.input-error`
- `.checkbox-base`
- `.radio-base`
- `.form-select-base`

Some newer customer-facing components use them—e.g. [ProductFilters.tsx](/C:/Users/USER/falli-shop/src/features/products/components/ProductFilters.tsx:74) uses `checkbox-base` and `radio-base`.

But [PreferencesSection.tsx](/C:/Users/USER/falli-shop/src/features/user-account/components/PreferencesSection.tsx:39) manually styles labels and uses plain `w-4 h-4` checkboxes. Admin forms independently recreate labels, inputs, errors, and focus behavior with raw Tailwind utilities.

Why it matters: controls will drift in focus rings, borders, disabled state, error presentation, and dark-mode behavior. The admin area may reasonably have a distinct visual theme, but it should be an intentional admin-specific system, not ad hoc reimplementation.

5. `@theme` token names collide with semantic class names

**Severity: Medium**

At the top of [index.css](/C:/Users/USER/falli-shop/src/styles/index.css:8), `--color-primary` and `--color-secondary` create Tailwind utilities such as `text-primary`. Later, the file defines custom semantic classes with exactly the same names:

- `.text-primary` at line 79
- `.text-secondary` at line 83

The custom classes intend neutral text colors (`gray-900` / white), whereas Tailwind’s generated `text-primary` is the blue token.

Why it matters: the same class name carries two meanings—brand blue versus primary body text. Depending on generated layer order, a component using `text-primary` may resolve unexpectedly. This makes the visual system fragile and hard to reason about.

6. Some global utilities are unused while equivalent local styling continues

**Severity: Low**

Examples of defined but apparently unused utilities include:

- `modal-base`
- `modal-content`
- `form-input-base`
- `border-subtle`
- `text-label`
- `dialog-icon-warning`
- `dialog-icon-text-warning`

Meanwhile, components use near-equivalent raw classes. For instance, [ConfirmDialog.tsx](/C:/Users/USER/falli-shop/src/components/ui/ConfirmDialog.tsx:42) manually uses yellow dialog colors rather than the available warning dialog utilities.

Why it matters: this is not urgent, but it indicates the stylesheet is becoming a partial design-system inventory rather than a reliable source of shared styling.

7. Card styling is applied inconsistently and sometimes redundantly

**Severity: Low**

`Card` already supplies `card-base` or `card-bordered` internally in [Card.tsx](/C:/Users/USER/falli-shop/src/components/ui/Card.tsx:20). Yet [ProductFilters.tsx](/C:/Users/USER/falli-shop/src/features/products/components/ProductFilters.tsx:29) passes `card-base` again through `className`.

Why it matters: harmless today, but it suggests uncertainty over whether consumers should use the component API or manually compose global card utilities.

The most worthwhile fixes, in order, are: restore/define `container-custom`; fix the two nonexistent utility references; settle the `text-primary` naming collision; then standardize customer-facing auth and account screens on the established semantic surface/text/form utilities.---


### Things to add

1. Two factor
2. the tab in product detail should be able to be scrolled horizontally

8. Check where notification is used. And notification should leave the  component folder to be in
 the admin feature folder
9. Fixing miss alignment
10.  Product placeholder