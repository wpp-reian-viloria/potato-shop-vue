<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goToOrders = () => {
  router.push('/orders');
};

const goHome = () => {
  router.push('/');
};
</script>

<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-content">
        <h1 @click="goHome" class="logo">🥔 Potato Shop</h1>
        <button @click="goToOrders" class="nav-button">Order History</button>
      </div>
    </nav>
    
    <main class="main-container">
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: #f5f7fa;
  color: #2c3e50;
}

#app {
  min-height: 100vh;
}

.navbar {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.8rem;
  font-weight: 700;
  color: #667eea;
  cursor: pointer;
  transition: color 0.3s;
}

.logo:hover {
  color: #5568d3;
}

.nav-button {
  padding: 0.6rem 1.2rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.nav-button:hover {
  background: #5568d3;
}

.main-container {
  min-height: calc(100vh - 80px);
}
</style>
