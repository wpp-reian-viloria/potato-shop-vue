<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useOrdersStore } from '../stores/orders';

const route = useRoute();
const router = useRouter();
const ordersStore = useOrdersStore();

const orderId = computed(() => route.params.orderId as string);
const order = computed(() => ordersStore.getOrderById(orderId.value));

const goHome = () => {
  router.push('/');
};

const viewOrders = () => {
  router.push('/orders');
};
</script>

<template>
  <div class="order-confirmation" v-if="order">
    <div class="confirmation-card">
      <div class="success-icon">✓</div>
      <h1>Order Confirmed!</h1>
      <p class="thank-you">Thank you for your order</p>

      <div class="order-details">
        <h2>Order Details</h2>
        <div class="detail-row">
          <span class="label">Order ID:</span>
          <span class="value">{{ order.id }}</span>
        </div>
        <div class="detail-row">
          <span class="label">Restaurant:</span>
          <span class="value">{{ order.restaurantName }}</span>
        </div>
        <div class="detail-row">
          <span class="label">Delivery Address:</span>
          <span class="value">{{ order.deliveryAddress }}</span>
        </div>
        <div class="detail-row">
          <span class="label">Estimated Delivery:</span>
          <span class="value">{{ order.estimatedDeliveryTime }}</span>
        </div>
        <div class="detail-row">
          <span class="label">Status:</span>
          <span class="value status">{{ order.status }}</span>
        </div>
      </div>

      <div class="order-items">
        <h3>Items Ordered</h3>
        <div v-for="item in order.items" :key="item.dish.id" class="order-item">
          <div class="item-info">
            <span class="item-name">{{ item.dish.name }}</span>
            <span class="item-quantity">x{{ item.quantity }}</span>
          </div>
          <span class="item-price">₱{{ (item.dish.price * item.quantity).toFixed(2) }}</span>
        </div>
        <div class="total-row">
          <span class="total-label">Total Amount:</span>
          <span class="total-amount">₱{{ order.totalAmount.toFixed(2) }}</span>
        </div>
      </div>

      <div class="actions">
        <button @click="viewOrders" class="btn-primary">View Order History</button>
        <button @click="goHome" class="btn-secondary">Back to Home</button>
      </div>
    </div>
  </div>

  <div v-else class="not-found">
    <h2>Order not found</h2>
    <button @click="goHome" class="btn-primary">Go Home</button>
  </div>
</template>

<style scoped>
.order-confirmation {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.confirmation-card {
  background: white;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.success-icon {
  width: 80px;
  height: 80px;
  background: #28a745;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  margin: 0 auto 1.5rem;
}

.confirmation-card h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.thank-you {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.order-details {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
}

.order-details h2 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #dee2e6;
}

.detail-row:last-child {
  border-bottom: none;
}

.label {
  font-weight: 600;
  color: #495057;
}

.value {
  color: #6c757d;
}

.status {
  text-transform: capitalize;
  color: #28a745;
  font-weight: 600;
}

.order-items {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
}

.order-items h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #dee2e6;
}

.item-info {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.item-name {
  font-weight: 500;
  color: #2c3e50;
}

.item-quantity {
  color: #6c757d;
  font-size: 0.9rem;
}

.item-price {
  font-weight: 600;
  color: #495057;
}

.total-row {
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  margin-top: 1rem;
  border-top: 2px solid #dee2e6;
  font-size: 1.2rem;
}

.total-label {
  font-weight: 700;
  color: #2c3e50;
}

.total-amount {
  font-weight: 700;
  color: #28a745;
}

.actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-primary, .btn-secondary {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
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
</style>
