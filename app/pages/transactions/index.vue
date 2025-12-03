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

const formatDate = (iso: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6">Transactions</h1>

    <div v-if="loading" class="text-gray-500 text-lg">Chargement des transactions...</div>

    <div v-if="errorMessage" class="text-red-600 font-semibold">{{ errorMessage }}</div>

    <div v-if="!loading && !errorMessage">
      <div v-if="transactionStore.transactions.length === 0" class="text-gray-500 mb-4">
        Aucune transaction trouvée.
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full bg-white border">
          <thead class="bg-gray-50">
          <tr>
            <th class="text-left px-4 py-2 text-sm font-medium text-gray-700">ID</th>
            <th class="text-left px-4 py-2 text-sm font-medium text-gray-700">Montant</th>
            <th class="text-left px-4 py-2 text-sm font-medium text-gray-700">Date</th>
            <th class="text-left px-4 py-2 text-sm font-medium text-gray-700">Status</th>
          </tr>
          </thead>
          <tbody>
          <tr
              v-for="t in transactionStore.transactions"
              :key="t.uuid"
              class="border-t hover:bg-gray-50"
          >
            <td class="px-4 py-3 text-sm text-gray-800 font-semibold">{{ t.uuid }}</td>
            <td class="px-4 py-3 text-sm text-gray-800">{{ t.amount }} €</td>
            <td class="px-4 py-3 text-sm text-gray-800">{{ formatDate(t.transactionDate) }}</td>
            <td class="px-4 py-3 text-sm">
                <span
                    v-if="t.isRefunded"
                    class="inline-block px-2 py-1 text-xs font-semibold text-red-700 bg-red-100 rounded"
                >
                  Remboursée
                </span>
              <span
                  v-else
                  class="inline-block px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded"
              >
                  Complétée
                </span>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Styles légers si besoin (déjà utilise Tailwind dans le template) */
</style>
