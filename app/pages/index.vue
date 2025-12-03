<template>
  <div class="flex items-center justify-center min-h-screen flex-col space-y-6">
    <h1 class="text-3xl font-bold underline">
      PaySurely
    </h1>

    <h2 class="text-2xl font-semibold mb-4">Bienvenue chez PaySurely</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <a href="/transactions" class="border border-gray-200 p-4 rounded-lg shadow-lg flex items-start space-x-4 cursor-pointer mb-4">
        <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xl font-bold">T</div>
        <div>
          <h3 class="text-xl font-semibold mb-1">Transactions</h3>
          <p class="text-gray-700">Gérer vos transactions</p>
        </div>
      </a>

      <a href="/#cards" class="border border-gray-200 p-4 rounded-lg shadow-lg flex items-start space-x-4 cursor-pointer mb-4">
        <div class="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center text-xl font-bold">T</div>
        <div>
          <h3 class="text-xl font-semibold mb-1">Cartes</h3>
          <p class="text-gray-700">Gérer vos cartes</p>
        </div>
      </a>
    </div>
  </div>
</template>
<script setup lang="ts">
</script>