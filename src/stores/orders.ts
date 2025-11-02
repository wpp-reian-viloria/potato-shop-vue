import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Order, OrderItem } from '../types/restaurant.types';

export const useOrdersStore = defineStore('orders', () => {
  const currentOrder = ref<OrderItem[]>([]);
  const orders = ref<Order[]>([]);
  const deliveryAddress = ref<string>('');

  const addToOrder = (item: OrderItem) => {
    const existingItem = currentOrder.value.find(
      i => i.dish.id === item.dish.id
    );

    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      currentOrder.value.push(item);
    }
  };

  const removeFromOrder = (dishId: string) => {
    const index = currentOrder.value.findIndex(i => i.dish.id === dishId);
    if (index !== -1) {
      currentOrder.value.splice(index, 1);
    }
  };

  const updateQuantity = (dishId: string, quantity: number) => {
    const item = currentOrder.value.find(i => i.dish.id === dishId);
    if (item) {
      if (quantity <= 0) {
        removeFromOrder(dishId);
      } else {
        item.quantity = quantity;
      }
    }
  };

  const getTotalAmount = () => {
    return currentOrder.value.reduce(
      (total, item) => total + item.dish.price * item.quantity,
      0
    );
  };

  const submitOrder = (restaurantId: string, restaurantName: string) => {
    if (currentOrder.value.length === 0 || !deliveryAddress.value) {
      return null;
    }

    const order: Order = {
      id: `order-${Date.now()}`,
      restaurantId,
      restaurantName,
      items: [...currentOrder.value],
      totalAmount: getTotalAmount(),
      deliveryAddress: deliveryAddress.value,
      estimatedDeliveryTime: getEstimatedDeliveryTime(),
      status: 'confirmed',
      createdAt: new Date()
    };

    orders.value.push(order);
    currentOrder.value = [];
    
    return order;
  };

  const getEstimatedDeliveryTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 30);
    return now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const rateOrder = (orderId: string, rating: number) => {
    const order = orders.value.find(o => o.id === orderId);
    if (order) {
      order.rating = rating;
    }
  };

  const getOrderById = (orderId: string) => {
    return orders.value.find(o => o.id === orderId);
  };

  const clearCurrentOrder = () => {
    currentOrder.value = [];
  };

  const setDeliveryAddress = (address: string) => {
    deliveryAddress.value = address;
  };

  return {
    currentOrder,
    orders,
    deliveryAddress,
    addToOrder,
    removeFromOrder,
    updateQuantity,
    getTotalAmount,
    submitOrder,
    rateOrder,
    getOrderById,
    clearCurrentOrder,
    setDeliveryAddress
  };
});
