# 🥔 Potato Shop - Vue TypeScript Application

A food delivery platform for discovering and ordering potato dishes from local restaurants.

## Features

This application implements all business requirements from `WPP_AGENT_GUIDE/DYNAMIC_INFO/BUSINESS_REQUIREMENT.md`:

- **REQ-001**: Restaurant list display - Browse all available restaurants
- **REQ-002**: Restaurant information - View name, address, and available dishes
- **REQ-003**: Search and filter - Filter by city, dish name, and cuisine
- **REQ-004**: Restaurant details - View detailed restaurant information and menu
- **REQ-005**: Order confirmation - Review order details after submission
- **REQ-006**: Restaurant rating - Rate restaurants after order completion

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **Vue Router** - Client-side routing
- **Pinia** - State management
- **CSS3** - Modern styling

## Installation

```bash
# Install dependencies
npm install
```

## Development

```bash
# Run development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

```bash
# Build for production
npm run build
```

## Preview Production Build

```bash
# Preview production build locally
npm run preview
```

## Project Structure

```
src/
├── main.ts                 # App entry point
├── App.vue                 # Root component with navigation
├── router/                 # Vue Router configuration
│   └── index.ts
├── stores/                 # Pinia stores
│   ├── restaurants.ts      # Restaurant data and filtering
│   └── orders.ts           # Order management and cart
├── views/                  # Page components
│   ├── HomeView.vue        # Restaurant list with filters
│   ├── RestaurantDetailView.vue  # Restaurant menu and ordering
│   ├── OrderConfirmationView.vue # Order confirmation
│   └── OrderHistoryView.vue      # Past orders with rating
├── components/             # Reusable components
│   ├── RestaurantCard.vue
│   ├── FilterBar.vue
│   ├── DishCard.vue
│   ├── OrderCart.vue
│   └── OrderHistoryCard.vue
├── types/                  # TypeScript definitions
│   └── restaurant.types.ts
└── styles/                 # Global styles
    └── main.css
```

## Usage

1. **Browse Restaurants**: View all available restaurants on the home page
2. **Filter**: Use the filter bar to search by city, dish name, or cuisine
3. **View Menu**: Click on a restaurant to see its full menu
4. **Add to Cart**: Select dishes and quantities, then add to cart
5. **Place Order**: Enter delivery address and submit order
6. **View Confirmation**: See order details and estimated delivery time
7. **Rate Order**: Access order history and rate your experience

## Sample Data

The application includes sample restaurants with potato-themed dishes:
- Potato Paradise (Manila) - American cuisine
- Spud Central (Quezon City) - Asian Fusion
- The Tuber House (Manila) - Mediterranean
- Fry Station (Makati) - Fast Food

---

**For AI Agents**: Please follow the instructions in `WPP_AGENT_GUIDE/AGENT_GUIDE.md`
