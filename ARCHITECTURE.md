# Fallible Shop Architecture

## Principles

- Organize by feature.
- Keep business rules inside features.
- Components render UI only.
- Hooks coordinate behavior.
- Services communicate with APIs.
- Shared code must be reused by at least two features.
- Constants belong to the feature that owns them.
- Typescript types belong to the feature that owns them.
- Every feature exposes a public API through index.ts.




src/
├── routes/
│   ├── index.ts
│   ├── paths.ts
│   ├── AppRoutes.tsx
│   └── ProtectedRoute.tsx