# Vue TypeScript Folder Structure

## Project Structure

```
potato-shop/
├── src/
│   ├── main.ts                # App entry point
│   ├── App.vue                # Root component
│   ├── router/                # Vue Router configuration
│   │   └── index.ts
│   ├── stores/                # Pinia stores (state management)
│   │   └── dishes.ts
│   ├── views/                 # Page components (route targets)
│   │   ├── HomeView.vue
│   │   └── MenuView.vue
│   ├── components/            # Reusable components (PascalCase)
│   │   ├── DishCard.vue
│   │   └── NavBar.vue
│   ├── composables/           # Composition API functions (use* prefix)
│   │   └── useDishes.ts
│   ├── services/              # API calls, external services
│   │   └── api.ts
│   ├── types/                 # TypeScript types/interfaces
│   │   └── dish.types.ts
│   ├── utils/                 # Helper functions
│   │   └── formatters.ts
│   ├── assets/                # Static assets (images, fonts)
│   └── styles/                # Global styles
│       └── main.css
├── public/                    # Static files (served at /)
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Key Conventions

**Core Files:**

- `main.ts` = app initialization, plugins
- `App.vue` = root component
- `router/` = route definitions
- `stores/` = Pinia state stores
- `views/` = page-level components
- `components/` = reusable UI components

**Naming:**

- Components: `PascalCase.vue`
- Composables: `useName.ts`
- Stores: `camelCase.ts`
- Utils: `camelCase.ts`
- Types: `name.types.ts`

**Routing Examples:**

```typescript
// src/router/index.ts
const routes = [
  { path: "/", component: HomeView },
  { path: "/menu", component: MenuView },
  { path: "/menu/:id", component: DishDetailView },
];
```
