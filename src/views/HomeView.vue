<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRestaurantsStore } from '../stores/restaurants';
import RestaurantCard from '../components/RestaurantCard.vue';
import FilterBar from '../components/FilterBar.vue';

const restaurantsStore = useRestaurantsStore();

const restaurants = computed(() => restaurantsStore.filteredRestaurants);
</script>

<template>
  <div class="home-view">
    <header class="header">
      <h1>🥔 Potato Shop</h1>
      <p class="subtitle">Discover the best potato dishes in your city</p>
    </header>

    <FilterBar />

    <main class="main-content">
      <div v-if="restaurants.length === 0" class="no-results">
        <p>No restaurants found matching your filters.</p>
        <button @click="restaurantsStore.clearFilters()" class="btn-secondary">
          Clear Filters
        </button>
      </div>

      <div v-else class="restaurant-grid">
        <RestaurantCard
          v-for="restaurant in restaurants"
          :key="restaurant.id"
          :restaurant="restaurant"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  text-align: center;
  margin-bottom: 3rem;
}

.header h1 {
  font-size: 3rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.2rem;
  color: #7f8c8d;
}

.main-content {
  margin-top: 2rem;
}

.restaurant-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.no-results {
  text-align: center;
  padding: 3rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.no-results p {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 1rem;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-secondary:hover {
  background: #5a6268;
}
</style>
