# Next.js Folder Structure (App Router)

## Project Structure

```
potato-shop/
├── src/
│   ├── app/                  # App Router: routes, layouts, pages
│   │   ├── api/              # API routes (folder = endpoint)
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   ├── globals.css       # Global styles
│   │   └── favicon.ico
│   ├── components/           # Reusable React components (PascalCase)
│   ├── data/                 # Static data, constants
│   ├── lib/                  # Utilities, helpers
│   ├── hooks/                # Custom hooks (use* prefix)
│   ├── types/                # TypeScript types
│   └── styles/               # Additional styles
├── public/                   # Static assets (served at /)
│   └── images/
├── WPP_AGENT_GUIDE/
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── README.md
```

## Key Conventions

**App Router Files:**

- `page.tsx` = route UI
- `layout.tsx` = shared layout
- `loading.tsx` = loading state
- `error.tsx` = error boundary
- `route.ts` = API endpoint
- `[param]/` = dynamic route

**Naming:**

- Components: `PascalCase.tsx`
- Hooks: `useName.ts`
- Utils: `camelCase.ts`
- Types: `name.types.ts`

**Routing Examples:**

```
/src/app/page.tsx              → /
/src/app/menu/page.tsx         → /menu
/src/app/menu/[id]/page.tsx    → /menu/:id
/src/app/api/dishes/route.ts   → /api/dishes
```
