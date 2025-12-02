<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="bg-blue-600 text-white p-4 shadow">
      <h1 class="text-xl font-bold">Mon Application</h1>
      <nav class="mt-2">
        <NuxtLink to="/" class="mr-4 hover:underline">Accueil</NuxtLink>
        <NuxtLink to="/#users" class="mr-4 hover:underline">Utilisateurs</NuxtLink>
        <NuxtLink to="/#transactions" class="hover:underline">Transactions</NuxtLink>
      </nav>
    </header>

    <!-- Contenu de la page -->
    <main class="flex-1 p-6">
      <NuxtPage />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-200 text-center p-4 mt-4">
      © 2025 Mon Application. Tous droits réservés.
    </footer>
  </div>
</template>
