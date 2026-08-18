<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const order = ref(null);
const selectedStatus = ref('');
const errorMessage = ref('');
const isLoading = ref(true);

const formatPrice = (price) =>
  new Intl.NumberFormat('nl-BE', {
    style: 'currency',
    currency: 'EUR'
  }).format(price);

const loadOrder = async () => {
  const token = localStorage.getItem('adminToken');

  try {
    const response = await fetch(
      `https://beneberry-backend.onrender.com/api/v1/orders/${route.params.id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    order.value = data.data.order;
    selectedStatus.value = order.value.status;
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};

const updateStatus = async () => {
  const token = localStorage.getItem('adminToken');

  const response = await fetch(
    `https://beneberry-backend.onrender.com/api/v1/orders/${route.params.id}/status`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status: selectedStatus.value })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    errorMessage.value = data.message;
    return;
  }

  order.value = data.data.order;
};

const deleteOrder = async () => {
  if (!window.confirm('Delete this order permanently?')) return;

  const token = localStorage.getItem('adminToken');

  const response = await fetch(
    `https://beneberry-backend.onrender.com/api/v1/orders/${route.params.id}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  if (response.ok) {
    router.push('/orders');
  } else {
    errorMessage.value = 'Could not delete order.';
  }
};

onMounted(loadOrder);
</script>

<template>
  <main class="detail-page">
    <button class="back-button" @click="router.push('/orders')">← Back to orders</button>

    <p v-if="isLoading">Loading order...</p>
    <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>

    <section v-else-if="order" class="detail-card">
      <p class="eyebrow">ORDER DETAILS</p>
      <h1>{{ order.customerName }}</h1>

      <div class="details">
        <p><strong>Address:</strong> {{ order.address }}</p>
        <p><strong>Flavour:</strong> {{ order.flavour }}</p>
        <p><strong>Size:</strong> {{ order.size }}</p>
        <p><strong>Toppings:</strong> {{ order.toppings.join(', ') || 'None' }}</p>
        <p><strong>Total:</strong> {{ formatPrice(order.price) }}</p>
      </div>

      <label for="status">Order status</label>
      <select id="status" v-model="selectedStatus">
        <option value="processing">Processing</option>
        <option value="shipped">Shipped</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <button class="save-button" @click="updateStatus">Save status</button>
      <button class="delete-button" @click="deleteOrder">Delete order</button>
    </section>
  </main>
</template>

<style scoped>
.detail-page {
  min-height: 100vh;
  padding: 2rem;
  background: #fffafc;
  font-family: Arial, sans-serif;
  color: #643848;
}

.back-button,
.save-button,
.delete-button {
  padding: 0.75rem 1rem;
  border: 0;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}

.back-button {
  background: transparent;
  color: #af4f75;
}

.detail-card {
  display: grid;
  gap: 1rem;
  width: min(92%, 600px);
  margin: 2rem auto;
  padding: 2rem;
  border: 1px solid #f0d4df;
  border-radius: 16px;
  background: white;
}

.eyebrow {
  margin: 0;
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 0.14em;
  color: #c25883;
}

h1 {
  margin: 0;
  color: #af4f75;
}

.details p {
  margin: 0.5rem 0;
}

select {
  padding: 0.75rem;
  border: 1px solid #efcad9;
  border-radius: 8px;
  font: inherit;
}

.save-button {
  background: #c25883;
  color: white;
}

.delete-button {
  background: #ffe0e0;
  color: #a12d2d;
}

.error {
  color: #b42318;
}
</style>