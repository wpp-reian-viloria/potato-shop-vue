# Installation & Setup Guide

## Quick Start

Run these commands to get the Potato Shop application running:

```bash
# 1. Install all dependencies
npm install

# 2. Start the development server
npm run dev
```

The application will open at **http://localhost:5173**

## What Gets Installed

When you run `npm install`, the following packages will be installed:

### Dependencies
- **vue** (^3.5.22) - Core Vue.js framework
- **vue-router** (^4.5.0) - Client-side routing
- **pinia** (^2.3.0) - State management

### Dev Dependencies
- **@vitejs/plugin-vue** (^6.0.1) - Vite plugin for Vue
- **typescript** (~5.9.3) - TypeScript compiler
- **vite** (^7.1.7) - Build tool and dev server
- **vue-tsc** (^3.1.0) - TypeScript checker for Vue
- **@types/node** (^24.6.0) - Node.js type definitions
- **@vue/tsconfig** (^0.8.1) - Vue TypeScript config

## Troubleshooting

### TypeScript Errors Before Installation

You'll see TypeScript errors about missing modules (`pinia`, `vue-router`) until you run `npm install`. This is expected and normal.

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port (5174, 5175, etc.).

### Node Version

This project requires Node.js 16 or higher. Check your version:

```bash
node --version
```

## Next Steps

After installation:

1. Open http://localhost:5173 in your browser
2. Browse the restaurant list
3. Try filtering by city, dish, or cuisine
4. Click on a restaurant to view its menu
5. Add items to cart and place an order
6. View your order history and rate restaurants

## Development Commands

```bash
# Start dev server with hot reload
npm run dev

# Type-check without building
npm run build

# Preview production build
npm run preview
```

## File Structure Created

```
src/
├── types/restaurant.types.ts       # TypeScript interfaces
├── stores/
│   ├── restaurants.ts              # Restaurant state & filtering
│   └── orders.ts                   # Cart & order management
├── router/index.ts                 # Route configuration
├── views/
│   ├── HomeView.vue                # Restaurant list page
│   ├── RestaurantDetailView.vue    # Restaurant menu page
│   ├── OrderConfirmationView.vue   # Order success page
│   └── OrderHistoryView.vue        # Past orders page
├── components/
│   ├── RestaurantCard.vue          # Restaurant list item
│   ├── FilterBar.vue               # Search filters
│   ├── DishCard.vue                # Menu item card
│   ├── OrderCart.vue               # Shopping cart
│   └── OrderHistoryCard.vue        # Order history item
├── main.ts                         # App initialization
├── App.vue                         # Root component
└── style.css                       # Global styles
```

## Features Implemented

✅ **REQ-001**: Restaurant list display  
✅ **REQ-002**: Restaurant information (name, address, dishes)  
✅ **REQ-003**: Filter by location and dish name  
✅ **REQ-004**: Restaurant detail view with full menu  
✅ **REQ-005**: Order confirmation with details  
✅ **REQ-006**: Restaurant rating system  

All business requirements from `WPP_AGENT_GUIDE/DYNAMIC_INFO/BUSINESS_REQUIREMENT.md` have been implemented.
