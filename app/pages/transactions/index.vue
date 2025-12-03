<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useTransactionStore } from '@/stores/transactions'

const transactionStore = useTransactionStore()

const loading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    await transactionStore.fetchTransactions()
  } catch (e) {
    errorMessage.value = 'Impossible de charger les transactions.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6">
      Transactions
    </h1>

    <!-- Loading -->
    <div v-if="loading" class="text-gray-500 text-lg">
      Chargement des transactions...
    </div>

    <!-- Error -->
    <div v-if="errorMessage" class="text-red-600 font-semibold">
      {{ errorMessage }}
    </div>

    <!-- Transactions list -->
    <div v-if="!loading && !errorMessage">
      <div v-if="transactionStore.transactions.length === 0" class="text-gray-500">
        Aucune transaction trouvée.
      </div>

      <ul class="space-y-4">
        <li
            v-for="t in transactionStore.transactions"
            :key="t.id"
            class="p-4 border rounded shadow-sm bg-white"
        >
          <p class="font-semibold">ID : {{ t.id }}</p>
          <p>Montant : <span class="font-medium">{{ t.amount }} €</span></p>
          <p>Date : {{ new Date(t.createdAt).toLocaleString() }}</p>
          <p>Status : {{ t.status }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
</style>
