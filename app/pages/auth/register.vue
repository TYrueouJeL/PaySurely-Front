<template>
  <div class="register-container">
    <h1 class="text-center">Inscription</h1>
    <form @submit.prevent="handleRegister" class="register-form">
      <div class="form-group">
        <label for="username">Nom d'utilisateur</label>
        <input
            id="username"
            type="text"
            v-model="username"
            placeholder="Entrez votre nom d'utilisateur"
            required
        />
      </div>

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

      <button type="submit" :disabled="loading">
        {{ loading ? 'Inscription...' : "S'inscrire" }}
      </button>

      <p class="text-center mt-6">Déjà un compte ?
        <a href="/auth/login" class="text-blue-600 hover:underline">Connectez-vous</a>
      </p>
    </form>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '~/stores/auth'

const username = ref('')
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)

const router = useRouter()
const auth = useAuthStore()

const handleRegister = async () => {
  errorMessage.value = ''
  loading.value = true

  try {
    const success = await auth.register(username.value, email.value, password.value)
    if (success) {
      router.push('/') // Redirection après inscription
    } else {
      errorMessage.value = "Échec de l'inscription. Veuillez réessayer."
    }
  } catch (err: any) {
    // Gestion des erreurs venant du backend
    if (err.response?.data?.message) {
      errorMessage.value = err.response.data.message
    } else {
      errorMessage.value = "Une erreur est survenue. Veuillez réessayer."
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.register-form .form-group {
  margin-bottom: 15px;
}

.register-form label {
  display: block;
  margin-bottom: 5px;
}

.register-form input {
  width: 100%;
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.register-form button {
  width: 100%;
  padding: 10px;
  background-color: #1e90ff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.register-form button:disabled {
  background-color: #a0c4ff;
  cursor: not-allowed;
}

.register-form button:hover:enabled {
  background-color: #0c7cd5;
}

.error {
  color: red;
  margin-top: 10px;
}
</style>
