<script setup lang="ts">
import { ref } from 'vue';
import { useOrdersStore } from '../stores/orders';
import type { Order } from '../types/restaurant.types';

const props = defineProps<{
  order: Order;
}>();

const ordersStore = useOrdersStore();
const showRating = ref(false);
const selectedRating = ref(props.order.rating || 0);

const submitRating = () => {
  if (selectedRating.value > 0) {
    ordersStore.rateOrder(props.order.id, selectedRating.value);
    showRating.value = false;
  }
};

const setRating = (rating: number) => {
  selectedRating.value = rating;
};
</script>

<template>
  <div class="order-history-card">
    <div class="order-header">
      <div>
        <h3>{{ order.restaurantName }}</h3>
        <p class="order-id">Order #{{ order.id }}</p>
      </div>
      <div class="order-status">
        <span :class="['status-badge', order.status]">{{ order.status }}</span>
      </div>
    </div>

    <div class="order-details">
      <p><strong>Delivery Address:</strong> {{ order.deliveryAddress }}</p>
      <p><strong>Order Date:</strong> {{ new Date(order.createdAt).toLocaleString() }}</p>
      <p><strong>Total Amount:</strong> ₱{{ order.totalAmount.toFixed(2) }}</p>
    </div>

    <div class="order-items">
      <h4>Items:</h4>
      <ul>
        <li v-for="item in order.items" :key="item.dish.id">
          {{ item.dish.name }} x{{ item.quantity }} - ₱{{ (item.dish.price * item.quantity).toFixed(2) }}
        </li>
      </ul>
    </div>

    <div class="rating-section">
      <div v-if="order.rating" class="existing-rating">
        <p>Your Rating: <span class="stars">{{ '⭐'.repeat(order.rating) }}</span></p>
      </div>
      <div v-else-if="!showRating">
        <button @click="showRating = true" class="rate-button">Rate this order</button>
      </div>
      <div v-else class="rating-input">
        <p>Rate your experience:</p>
        <div class="stars-selector">
          <span
            v-for="star in 5"
            :key="star"
            @click="setRating(star)"
            :class="['star', { active: star <= selectedRating }]"
          >
            ⭐
          </span>
        </div>
        <div class="rating-actions">
          <button @click="submitRating" :disabled="selectedRating === 0" class="submit-rating">
            Submit
          </button>
          <button @click="showRating = false" class="cancel-rating">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.order-history-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e9ecef;
}

.order-header h3 {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.order-id {
  font-size: 0.85rem;
  color: #7f8c8d;
}

.status-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
}

.status-badge.confirmed {
  background: #d4edda;
  color: #155724;
}

.status-badge.pending {
  background: #fff3cd;
  color: #856404;
}

.status-badge.delivered {
  background: #cce5ff;
  color: #004085;
}

.order-details {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e9ecef;
}

.order-details p {
  margin: 0.5rem 0;
  color: #495057;
  font-size: 0.95rem;
}

.order-items h4 {
  font-size: 1rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.order-items ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.order-items li {
  padding: 0.4rem 0;
  color: #495057;
  font-size: 0.9rem;
}

.rating-section {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
}

.existing-rating {
  color: #495057;
}

.existing-rating .stars {
  font-size: 1.2rem;
}

.rate-button {
  padding: 0.5rem 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.3s;
}

.rate-button:hover {
  background: #5568d3;
}

.rating-input p {
  margin-bottom: 0.5rem;
  color: #495057;
  font-weight: 600;
}

.stars-selector {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.star {
  font-size: 2rem;
  cursor: pointer;
  opacity: 0.3;
  transition: opacity 0.2s;
}

.star.active {
  opacity: 1;
}

.star:hover {
  opacity: 0.7;
}

.rating-actions {
  display: flex;
  gap: 0.5rem;
}

.submit-rating, .cancel-rating {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.3s;
}

.submit-rating {
  background: #28a745;
  color: white;
}

.submit-rating:hover:not(:disabled) {
  background: #218838;
}

.submit-rating:disabled {
  background: #6c757d;
  cursor: not-allowed;
  opacity: 0.6;
}

.cancel-rating {
  background: #6c757d;
  color: white;
}

.cancel-rating:hover {
  background: #5a6268;
}
</style>
