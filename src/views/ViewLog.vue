<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
const email = ref('');
const router = useRouter();
const password = ref('');
const errorMessage = ref('');
const successMessage = ref('');
const isLoading = ref(false);

const login = async () => {
  errorMessage.value = '';
  successMessage.value = '';
  isLoading.value = true;

  try {
    const response = await fetch('https://beneberry-backend.onrender.com/api/v1/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed.');
    }

    localStorage.setItem('adminToken', data.token);
    router.push('/orders');

    successMessage.value = 'Login successful. Token saved in the browser.';
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};
</script>
<template>
  <main class="login-page">
    <div class="pink-wave"></div>
    <div class="blush blush-left"></div>
    <div class="blush blush-right"></div>

    <form class="login-card" @submit.prevent="login">
      <p class="eyebrow">BEN & JERRY'S</p>
      <h1>Admin's<br /><span>portal.</span></h1>
      <p class="intro">Sign in to manage the ice-cream orders.</p>

      <div class="field">
        <label for="email">Email address</label>
        <input id="email" v-model="email" type="email" required />
      </div>

      <div class="field">
        <label for="password">Password</label>
        <input id="password" v-model="password" type="password" required />
      </div>

      <p v-if="errorMessage" class="message error">{{ errorMessage }}</p>
      <p v-if="successMessage" class="message success">{{ successMessage }}</p>

      <button :disabled="isLoading">
        {{ isLoading ? 'Logging in...' : 'To the sweet portal →' }}
      </button>
    </form>
  </main>
</template>

<style scoped>
.login-page {
  position: relative;
  display: grid;
  min-height: 100vh;
  place-items: center;
  overflow: hidden;
  background: #fffdfd;
  color: #c25883;
  font-family: Arial, sans-serif;
}

.pink-wave {
  position: absolute;
  top: -105px;
  left: -5%;
  width: 110%;
  height: 260px;
  background: linear-gradient(110deg, #bf547f, #dd7498);
  border-radius: 0 0 48% 52% / 0 0 35% 48%;
  transform: rotate(-2deg);
}

.blush {
  position: absolute;
  width: 230px;
  height: 230px;
  border-radius: 50%;
  background: #f6b6d1;
  filter: blur(55px);
  opacity: 0.55;
}

.blush-left {
  top: 220px;
  left: -110px;
}

.blush-right {
  right: -110px;
  bottom: -70px;
}

.login-card {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 1rem;
  width: min(86%, 380px);
  padding: 3.3rem 2.4rem 2.5rem;
  border: 1px solid #f1ccdc;
  border-radius: 22px;
  background: rgb(255 255 255 / 88%);
  box-shadow: 0 20px 60px rgb(180 69 115 / 18%);
  backdrop-filter: blur(8px);
}

.eyebrow {
  margin: 0;
  font-size: 0.7rem;
  font-weight: bold;
  letter-spacing: 0.16em;
}

h1 {
  margin: 0;
  font-size: clamp(3rem, 9vw, 4.8rem);
  line-height: 0.8;
  letter-spacing: -0.08em;
  color: #bd4f7d;
}

h1 span {
  color: #ef94b6;
}

.intro {
  margin: 0 0 0.5rem;
  color: #87576a;
  line-height: 1.5;
}

.field {
  display: grid;
  gap: 0.4rem;
}

label {
  font-size: 0.78rem;
  font-weight: bold;
  letter-spacing: 0.04em;
}

input {
  box-sizing: border-box;
  width: 100%;
  padding: 0.85rem 0.9rem;
  border: 1px solid #efcad9;
  border-radius: 10px;
  outline: none;
  color: #6b334a;
  font: inherit;
}

input:focus {
  border-color: #c25883;
  box-shadow: 0 0 0 3px #f9dbe7;
}

button {
  margin-top: 0.5rem;
  padding: 0.9rem 1rem;
  border: 0;
  border-radius: 10px;
  background: #c25883;
  color: white;
  font: inherit;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background: #a9446e;
}

button:disabled {
  cursor: wait;
  opacity: 0.7;
}

.message {
  margin: 0;
  font-size: 0.9rem;
}

.error {
  color: #b42318;
}

.success {
  color: #067647;
}
</style>