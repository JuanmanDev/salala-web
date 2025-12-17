<template>
  <header class="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="text-2xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent mr-4">
        Salalà
      </NuxtLink>

      <!-- Navigation -->
      <UNavigationMenu 
        :items="navItems" 
        class="flex-1 justify-center max-w-md mx-auto"
      >
        <template #item="{ item }">
           <div class="flex items-center gap-2">
             <UIcon :name="item.icon" class="w-5 h-5" />
             <span class="hidden md:inline">{{ item.label }}</span>
           </div>
        </template>
      </UNavigationMenu>

      <div class="flex items-center gap-2 ml-4">
        <!-- Language Switcher -->
        <USelectMenu
          v-model="locale"
          :options="locales"
          option-attribute="name"
          value-attribute="code"
          variant="ghost"
          icon="i-heroicons-language"
          color="neutral"
          :ui="{ icon: { leading: 'w-5 h-5' } }"
        >
           <template #label>
              {{ locales.find(l => l.code === locale)?.name }}
           </template>
        </USelectMenu>

        <!-- Cart Button -->
        <UButton
          color="primary"
          variant="ghost"
          icon="i-heroicons-shopping-bag"
          :ui="{ rounded: 'rounded-full' }"
          class="relative"
          @click="cart.toggleCart()"
        >
          <span v-if="cart.totalItems > 0" class="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white font-bold ring-2 ring-gray-950">
            {{ cart.totalItems }}
          </span>
        </UButton>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const { locale, locales, t } = useI18n()
const cart = useCartStore()

const navItems = computed(() => [
  { label: t('nav.home', 'Inicio'), icon: 'i-heroicons-home', to: '/' },
  { label: t('nav.menu', 'Carta'), icon: 'i-heroicons-book-open', to: '/menu' },
  { label: t('nav.reviews', 'Reseñas'), icon: 'i-heroicons-star', to: '/#reviews' },
  { label: t('nav.contact', 'Visítanos'), icon: 'i-heroicons-map-pin', to: '/contact' }
])
</script>
