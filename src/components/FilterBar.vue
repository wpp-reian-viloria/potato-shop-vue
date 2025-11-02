<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRestaurantsStore } from '../stores/restaurants';

const restaurantsStore = useRestaurantsStore();

const city = ref('');
const dishName = ref('');
const cuisine = ref('');

watch([city, dishName, cuisine], () => {
  restaurantsStore.setFilters({
    city: city.value || undefined,
    dishName: dishName.value || undefined,
    cuisine: cuisine.value || undefined
  });
});

const clearAll = () => {
  city.value = '';
  dishName.value = '';
  cuisine.value = '';
  restaurantsStore.clearFilters();
};
</script>

<template>
  <div class="filter-bar">
    <div class="filter-group">
      <label for="city">City</label>
      <input
        id="city"
        v-model="city"
        type="text"
        placeholder="e.g., Manila"
        class="filter-input"
      />
    </div>

    <div class="filter-group">
      <label for="dish">Dish Name</label>
      <input
        id="dish"
        v-model="dishName"
        type="text"
        placeholder="e.g., Fries"
        class="filter-input"
      />
    </div>

    <div class="filter-group">
      <label for="cuisine">Cuisine</label>
      <input
        id="cuisine"
        v-model="cuisine"
        type="text"
        placeholder="e.g., American"
        class="filter-input"
      />
    </div>

    <button @click="clearAll" class="clear-button">Clear All</button>
  </div>
</template>

<style scoped>
.filter-bar {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: end;
  margin-bottom: 2rem;
}

.filter-group {
  flex: 1;
  min-width: 200px;
}

.filter-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #495057;
  margin-bottom: 0.5rem;
}

.filter-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.filter-input:focus {
  outline: none;
  border-color: #667eea;
}

.clear-button {
  padding: 0.75rem 1.5rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
  white-space: nowrap;
}

.clear-button:hover {
  background: #5a6268;
}
</style>
