<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
    <AppHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <AppFooter />
    <CartDrawer />
  </div>
</template>

<script setup lang="ts">
// Components will be auto-imported
</script>
