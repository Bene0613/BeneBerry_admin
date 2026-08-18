<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const orders = ref([]);
const isLoading = ref(true);
const errorMessage = ref('');

const formatPrice = (price) => {
  return new Intl.NumberFormat('nl-BE', {
    style: 'currency',
    currency: 'EUR'
  }).format(price);
};

const loadOrders = async () => {
  const token = localStorage.getItem('adminToken');

  if (!token) {
    router.replace('/login');
    return;
  }

  try {
    const response = await fetch('https://beneberry-backend.onrender.com/api/v1/orders', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Could not load orders.');
    }

    orders.value = data.data.orders;
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};

const logout = () => {
  localStorage.removeItem('adminToken');
  router.push('/login');
};

onMounted(loadOrders);
</script>

<template>
  <main class="orders-page">
    <header class="topbar">
      <div>
        <p class="eyebrow">BEN & JERRY'S</p>
        <h1>Orders</h1>
      </div>

      <button class="logout-button" @click="logout">Log out</button>
    </header>

    <section class="content">
      <p v-if="isLoading">Loading orders...</p>
      <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>

      <p v-else-if="orders.length === 0" class="empty">
        No orders yet. New customer orders will appear here.
      </p>

      <div v-else class="order-grid">
        <RouterLink v-for="order in orders"
  :key="order._id"
  :to="{ name: 'order-detail', params: { id: order._id } }"
  class="order-card"
>
          <div class="card-top">
            <h2>{{ order.customerName }}</h2>
            <span class="status" :class="order.status">
              {{ order.status }}
            </span>
          </div>

          <p>{{ order.flavour }} · {{ order.size }}</p>
          <p>Toppings: {{ order.toppings.join(', ') || 'None' }}</p>
          <strong>{{ formatPrice(order.price) }}</strong>
          <p class="details-hint">Take a closer lick→</p>
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.orders-page {
  min-height: 100vh;
  background: #fffafc;
  color: #643848;
  font-family: Arial, sans-serif;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2rem clamp(1.5rem, 7vw, 7rem);
  background: #c25883;
  color: white;
}

.eyebrow {
  margin: 0;
  font-size: 0.7rem;
  font-weight: bold;
  letter-spacing: 0.16em;
}

h1 {
  margin: 0.35rem 0 0;
  font-size: 2.6rem;
}

.content {
  width: min(1100px, 88%);
  margin: 3rem auto;
}

.logout-button {
  padding: 0.7rem 1rem;
  border: 1px solid white;
  border-radius: 8px;
  background: transparent;
  color: white;
  cursor: pointer;
}

.order-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}

.order-card,
.empty {
  padding: 1.4rem;
  border: 1px solid #f0d4df;
  border-radius: 14px;
  background: white;
  box-shadow: 0 8px 24px rgb(161 77 114 / 8%);
  color: inherit;
  cursor: pointer;
  text-decoration: none;
}

.details-hint {
  margin: 1rem 0 0;
  color: #c25883;
  font-size: 0.9rem;
  font-weight: bold;
}

.card-top {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 1rem;
}

h2 {
  margin: 0;
  color: #af4f75;
  font-size: 1.2rem;
}

.status {
  padding: 0.3rem 0.55rem;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: bold;
  text-transform: capitalize;
}

.processing {
  background: #fff1c9;
  color: #8a5a00;
}

.shipped {
  background: #d9f5e4;
  color: #17663b;
}

.cancelled {
  background: #ffe0e0;
  color: #a12d2d;
}

.error {
  color: #b42318;
}
</style>