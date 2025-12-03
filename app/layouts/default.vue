<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow">
      <div class="container mx-auto flex flex-col md:flex-row md:justify-between md:items-center">
        <NuxtLink to="/" class="text-2xl font-semibold cursor-pointer">PaySurely</NuxtLink>

        <nav class="mt-2 flex items-center gap-4">
          <NuxtLink to="/transactions" class="text-white hover:text-blue-300 px-2">
            Transactions
          </NuxtLink>

          <!-- BOUTON LOGOUT -->
          <button
              v-if="auth.user"
              @click="handleLogout"
              class="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white font-medium transition"
          >
            Logout
          </button>

          <!-- Bouton Login si non connecté -->
          <NuxtLink
              v-else
              to="/auth/login"
              class="bg-white text-blue-600 px-3 py-1 font-medium rounded hover:bg-gray-200 transition"
          >
            Login
          </NuxtLink>
        </nav>
      </div>
    </header>

    <!-- Contenu -->
    <main class="flex-1 p-6">
      <NuxtPage />
    </main>

    <!-- Footer -->
    <footer></footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  auth.logout()
  router.push('/auth/login')
}
</script>
