<template>
  <div class="login-container">
    <h1 class="text-center">Connexion</h1>
    <form @submit.prevent="handleLogin" class="login-form">
      <div class="form-group">
        <label for="email">Email</label>
        <input
            id="email"
            type="email"
            v-model="email"
            placeholder="Entrez votre email"
            required
        />
      </div>

      <div class="form-group">
        <label for="password">Mot de passe</label>
        <input
            id="password"
            type="password"
            v-model="password"
            placeholder="Entrez votre mot de passe"
            required
        />
      </div>

      <button type="submit">Se connecter</button>

      <p class="text-center mt-6">Pas de compte ?
        <a href="/auth/register" class="text-blue-600 hover:underline">Inscrivez-vous</a>
      </p>
    </form>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '~/stores/auth'

const email = ref('')
const password = ref('')
const errorMessage = ref('')

const router = useRouter()
const auth = useAuthStore()

const handleLogin = async () => {
  const success = await auth.login(email.value, password.value)
  if (success) {
    router.push('/') // Redirection après login
  } else {
    errorMessage.value = 'Email ou mot de passe incorrect'
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.login-form .form-group {
  margin-bottom: 15px;
}

.login-form label {
  display: block;
  margin-bottom: 5px;
}

.login-form input {
  width: 100%;
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.login-form button {
  width: 100%;
  padding: 10px;
  background-color: #1e90ff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.login-form button:hover {
  background-color: #0c7cd5;
}

.error {
  color: red;
  margin-top: 10px;
}
</style>
