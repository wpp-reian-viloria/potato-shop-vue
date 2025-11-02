<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useOrdersStore } from '../stores/orders';
import OrderHistoryCard from '../components/OrderHistoryCard.vue';

const router = useRouter();
const ordersStore = useOrdersStore();

const orders = computed(() => ordersStore.orders);

const goHome = () => {
  router.push('/');
};
</script>

<template>
  <div class="order-history">
    <header class="header">
      <button @click="goHome" class="back-button">← Back to Home</button>
      <h1>Order History</h1>
    </header>

    <div v-if="orders.length === 0" class="no-orders">
      <p>You haven't placed any orders yet.</p>
      <button @click="goHome" class="btn-primary">Browse Restaurants</button>
    </div>

    <div v-else class="orders-list">
      <OrderHistoryCard
        v-for="order in orders"
        :key="order.id"
        :order="order"
      />
    </div>
  </div>
</template>

<style scoped>
.order-history {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  margin-bottom: 2rem;
}

.back-button {
  padding: 0.5rem 1rem;
  background: transparent;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  margin-bottom: 1rem;
  transition: all 0.3s;
}

.back-button:hover {
  background: #f8f9fa;
  border-color: #aaa;
}

.header h1 {
  font-size: 2.5rem;
  color: #2c3e50;
}

.no-orders {
  text-align: center;
  padding: 4rem 2rem;
  background: #f8f9fa;
  border-radius: 12px;
}

.no-orders p {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 1.5rem;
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

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
</style>
