import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import RestaurantDetailView from '../views/RestaurantDetailView.vue';
import OrderConfirmationView from '../views/OrderConfirmationView.vue';
import OrderHistoryView from '../views/OrderHistoryView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/restaurant/:id',
      name: 'restaurant-detail',
      component: RestaurantDetailView
    },
    {
      path: '/order-confirmation/:orderId',
      name: 'order-confirmation',
      component: OrderConfirmationView
    },
    {
      path: '/orders',
      name: 'order-history',
      component: OrderHistoryView
    }
  ]
});

export default router;
