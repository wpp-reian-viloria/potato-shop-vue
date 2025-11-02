<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useRestaurantsStore } from '../stores/restaurants';
import { useOrdersStore } from '../stores/orders';
import DishCard from '../components/DishCard.vue';
import OrderCart from '../components/OrderCart.vue';

const route = useRoute();
const router = useRouter();
const restaurantsStore = useRestaurantsStore();
const ordersStore = useOrdersStore();

const restaurantId = computed(() => route.params.id as string);
const restaurant = computed(() => restaurantsStore.getRestaurantById(restaurantId.value));

const showCart = ref(false);

const goBack = () => {
  router.push('/');
};

const toggleCart = () => {
  showCart.value = !showCart.value;
};

const handleCheckout = () => {
  if (ordersStore.currentOrder.length > 0 && restaurant.value) {
    const order = ordersStore.submitOrder(restaurant.value.id, restaurant.value.name);
    if (order) {
      router.push(`/order-confirmation/${order.id}`);
    }
  }
};
</script>

<template>
  <div class="restaurant-detail" v-if="restaurant">
    <button @click="goBack" class="back-button">← Back to Restaurants</button>

    <header class="restaurant-header">
      <div class="restaurant-info">
        <h1>{{ restaurant.name }}</h1>
        <p class="cuisine">{{ restaurant.cuisine }}</p>
        <p class="address">📍 {{ restaurant.address }}, {{ restaurant.city }}</p>
        <p class="rating">⭐ {{ restaurant.rating }} / 5.0</p>
      </div>
    </header>

    <div class="content-wrapper">
      <main class="dishes-section">
        <h2>Menu</h2>
        <div class="dishes-grid">
          <DishCard
            v-for="dish in restaurant.dishes"
            :key="dish.id"
            :dish="dish"
          />
        </div>
      </main>

      <aside class="cart-sidebar" :class="{ 'show-mobile': showCart }">
        <OrderCart 
          :restaurant-name="restaurant.name"
          @checkout="handleCheckout"
        />
      </aside>
    </div>

    <button 
      v-if="ordersStore.currentOrder.length > 0"
      @click="toggleCart" 
      class="mobile-cart-toggle"
    >
      🛒 Cart ({{ ordersStore.currentOrder.length }})
    </button>
  </div>

  <div v-else class="not-found">
    <h2>Restaurant not found</h2>
    <button @click="goBack" class="btn-primary">Go Back</button>
  </div>
</template>

<style scoped>
.restaurant-detail {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
}

.back-button {
  padding: 0.5rem 1rem;
  background: transparent;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  margin-bottom: 1.5rem;
  transition: all 0.3s;
}

.back-button:hover {
  background: #f8f9fa;
  border-color: #aaa;
}

.restaurant-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.restaurant-info h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.cuisine {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 0.5rem;
}

.address, .rating {
  font-size: 1rem;
  opacity: 0.9;
  margin: 0.25rem 0;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
}

.dishes-section h2 {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #2c3e50;
}

.dishes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.cart-sidebar {
  position: sticky;
  top: 2rem;
  height: fit-content;
}

.mobile-cart-toggle {
  display: none;
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  padding: 1rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  z-index: 100;
}

.not-found {
  text-align: center;
  padding: 4rem 2rem;
}

.not-found h2 {
  font-size: 2rem;
  color: #7f8c8d;
  margin-bottom: 1rem;
}

.btn-primary {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-primary:hover {
  background: #5568d3;
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
  }

  .cart-sidebar {
    display: none;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    max-width: 400px;
    background: white;
    box-shadow: -4px 0 12px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    overflow-y: auto;
  }

  .cart-sidebar.show-mobile {
    display: block;
  }

  .mobile-cart-toggle {
    display: block;
  }
}
</style>
