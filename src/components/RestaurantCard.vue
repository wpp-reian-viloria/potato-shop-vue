<script setup lang="ts">
import { useRouter } from 'vue-router';
import type { Restaurant } from '../types/restaurant.types';

const props = defineProps<{
  restaurant: Restaurant;
}>();

const router = useRouter();

const viewDetails = () => {
  router.push(`/restaurant/${props.restaurant.id}`);
};
</script>

<template>
  <div class="restaurant-card" @click="viewDetails">
    <div class="card-header">
      <h3>{{ restaurant.name }}</h3>
      <span class="rating">⭐ {{ restaurant.rating }}</span>
    </div>
    <p class="cuisine">{{ restaurant.cuisine }}</p>
    <p class="address">📍 {{ restaurant.address }}, {{ restaurant.city }}</p>
    <p class="dishes-count">{{ restaurant.dishes.length }} dishes available</p>
  </div>
</template>

<style scoped>
.restaurant-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s;
}

.restaurant-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 0.75rem;
}

.card-header h3 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin: 0;
}

.rating {
  font-size: 1rem;
  color: #f39c12;
  font-weight: 600;
}

.cuisine {
  font-size: 1rem;
  color: #667eea;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.address {
  font-size: 0.9rem;
  color: #7f8c8d;
  margin-bottom: 0.5rem;
}

.dishes-count {
  font-size: 0.9rem;
  color: #95a5a6;
}
</style>
