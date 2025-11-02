<script setup lang="ts">
import { computed, ref } from 'vue';
import { useOrdersStore } from '../stores/orders';

defineProps<{
  restaurantName: string;
}>();

const emit = defineEmits<{
  checkout: [];
}>();

const ordersStore = useOrdersStore();
const deliveryAddress = computed({
  get: () => ordersStore.deliveryAddress,
  set: (value) => ordersStore.setDeliveryAddress(value)
});

const cartItems = computed(() => ordersStore.currentOrder);
const totalAmount = computed(() => ordersStore.getTotalAmount());

const updateQuantity = (dishId: string, quantity: number) => {
  ordersStore.updateQuantity(dishId, quantity);
};

const removeItem = (dishId: string) => {
  ordersStore.removeFromOrder(dishId);
};

const handleCheckout = () => {
  if (deliveryAddress.value && cartItems.value.length > 0) {
    emit('checkout');
  }
};
</script>

<template>
  <div class="order-cart">
    <h2>Your Order</h2>
    <p class="restaurant-name">{{ restaurantName }}</p>

    <div v-if="cartItems.length === 0" class="empty-cart">
      <p>Your cart is empty</p>
    </div>

    <div v-else class="cart-content">
      <div class="cart-items">
        <div v-for="item in cartItems" :key="item.dish.id" class="cart-item">
          <div class="item-details">
            <h4>{{ item.dish.name }}</h4>
            <p class="item-price">₱{{ item.dish.price.toFixed(2) }}</p>
          </div>
          <div class="item-controls">
            <div class="quantity-control">
              <button @click="updateQuantity(item.dish.id, item.quantity - 1)" class="qty-btn">-</button>
              <span class="qty">{{ item.quantity }}</span>
              <button @click="updateQuantity(item.dish.id, item.quantity + 1)" class="qty-btn">+</button>
            </div>
            <button @click="removeItem(item.dish.id)" class="remove-btn">🗑️</button>
          </div>
          <p class="item-total">₱{{ (item.dish.price * item.quantity).toFixed(2) }}</p>
        </div>
      </div>

      <div class="delivery-address">
        <label for="address">Delivery Address</label>
        <textarea
          id="address"
          v-model="deliveryAddress"
          placeholder="Enter your delivery address"
          rows="3"
        ></textarea>
      </div>

      <div class="cart-total">
        <span class="total-label">Total:</span>
        <span class="total-amount">₱{{ totalAmount.toFixed(2) }}</span>
      </div>

      <button
        @click="handleCheckout"
        :disabled="!deliveryAddress"
        class="checkout-button"
      >
        Place Order
      </button>
    </div>
  </div>
</template>

<style scoped>
.order-cart {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.order-cart h2 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.restaurant-name {
  font-size: 0.9rem;
  color: #667eea;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.empty-cart {
  text-align: center;
  padding: 2rem 0;
  color: #7f8c8d;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.cart-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.item-details h4 {
  font-size: 1rem;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.item-price {
  font-size: 0.9rem;
  color: #7f8c8d;
  margin-bottom: 0.5rem;
}

.item-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 0.5rem;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  border-radius: 6px;
  padding: 0.25rem;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: #e9ecef;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  color: #495057;
}

.qty {
  min-width: 24px;
  text-align: center;
  font-weight: 600;
}

.remove-btn {
  padding: 0.25rem 0.5rem;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
}

.item-total {
  font-weight: 700;
  color: #28a745;
  text-align: right;
}

.delivery-address {
  margin-bottom: 1.5rem;
}

.delivery-address label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #495057;
  margin-bottom: 0.5rem;
}

.delivery-address textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 0.9rem;
  font-family: inherit;
  resize: vertical;
}

.delivery-address textarea:focus {
  outline: none;
  border-color: #667eea;
}

.cart-total {
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  border-top: 2px solid #dee2e6;
  margin-bottom: 1rem;
}

.total-label {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2c3e50;
}

.total-amount {
  font-size: 1.3rem;
  font-weight: 700;
  color: #28a745;
}

.checkout-button {
  width: 100%;
  padding: 1rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.checkout-button:hover:not(:disabled) {
  background: #218838;
}

.checkout-button:disabled {
  background: #6c757d;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
