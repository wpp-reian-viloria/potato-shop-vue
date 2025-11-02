<script setup lang="ts">
import { ref } from 'vue';
import { useOrdersStore } from '../stores/orders';
import type { Dish } from '../types/restaurant.types';

const props = defineProps<{
  dish: Dish;
}>();

const ordersStore = useOrdersStore();
const quantity = ref(1);

const addToCart = () => {
  ordersStore.addToOrder({
    dish: props.dish,
    quantity: quantity.value
  });
  quantity.value = 1;
};
</script>

<template>
  <div class="dish-card">
    <div class="dish-info">
      <h3>{{ dish.name }}</h3>
      <p class="description">{{ dish.description }}</p>
      <p class="category">{{ dish.category }}</p>
      <p class="price">₱{{ dish.price.toFixed(2) }}</p>
    </div>
    <div class="dish-actions">
      <div class="quantity-selector">
        <button @click="quantity = Math.max(1, quantity - 1)" class="qty-btn">-</button>
        <span class="quantity">{{ quantity }}</span>
        <button @click="quantity++" class="qty-btn">+</button>
      </div>
      <button @click="addToCart" class="add-button">Add to Cart</button>
    </div>
  </div>
</template>

<style scoped>
.dish-card {
  background: white;
  border-radius: 8px;
  padding: 1.25rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.dish-info h3 {
  font-size: 1.25rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.description {
  font-size: 0.9rem;
  color: #7f8c8d;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.category {
  font-size: 0.85rem;
  color: #667eea;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.price {
  font-size: 1.3rem;
  color: #28a745;
  font-weight: 700;
}

.dish-actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid #ced4da;
  border-radius: 6px;
  padding: 0.25rem;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #f8f9fa;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  color: #495057;
  transition: background 0.2s;
}

.qty-btn:hover {
  background: #e9ecef;
}

.quantity {
  min-width: 30px;
  text-align: center;
  font-weight: 600;
  color: #2c3e50;
}

.add-button {
  flex: 1;
  padding: 0.6rem 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.add-button:hover {
  background: #5568d3;
}
</style>
