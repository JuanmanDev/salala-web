<template>
  <div class="container mx-auto px-4 py-8 pb-24">
    <div class="mb-8 text-center">
      <h1 class="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
        {{ $t('menu.title', 'Nuestra Carta') }}
      </h1>
      <div class="max-w-md mx-auto relative">
        <UInput
          v-model="searchQuery"
          icon="i-heroicons-magnifying-glass"
          placeholder="Buscar..."
          size="lg"
          :ui="{ icon: { trailing: { pointer: '' } } }"
          class="w-full"
        >
          <template #trailing>
            <UButton
              v-show="searchQuery !== ''"
              color="gray"
              variant="link"
              icon="i-heroicons-x-mark"
              :padded="false"
              @click="searchQuery = ''"
            />
          </template>
        </UInput>
      </div>
    </div>

    <div v-if="filteredMenu.length > 0">
      <MenuSection
        v-for="category in filteredMenu"
        :key="category.slug"
        :title="category.name[$i18n.locale]"
        :items="category.items"
      />
    </div>

    <div v-if="filteredMenu.length > 0" class="mt-8 mb-8 text-center bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
       <h3 class="text-xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">¿Todo listo?</h3>
       <UButton
          size="xl"
          color="primary"
          icon="i-heroicons-shopping-bag"
          class="w-full md:w-auto px-12 py-4 text-lg shadow-xl ring-4 ring-primary-900/50"
          :ui="{ rounded: 'rounded-full' }"
          @click="cartStore.toggleCart()"
        >
          <div class="flex items-center gap-2">
             <span>Finalizar Pedido y Solicitar por WhatsApp</span>
             <UIcon name="i-heroicons-arrow-right" class="w-5 h-5" />
          </div>
       </UButton>
    </div>

    <div v-else class="text-center py-12 text-gray-500">
      <p class="text-xl">No se encontraron platos que coincidan con "{{ searchQuery }}"</p>
      <UButton color="primary" variant="link" @click="searchQuery = ''" class="mt-4">Ver todos los platos</UButton>
    </div>

    <!-- Sticky Bottom Bar Mobile -->
    <div class="fixed bottom-4 left-4 right-4 z-40 md:hidden" v-if="cartStore.totalItems > 0">
       <UButton
          block
          size="xl"
          color="primary"
          icon="i-heroicons-shopping-bag"
          class="shadow-xl ring-2 ring-white/10"
          :ui="{ rounded: 'rounded-xl' }"
          @click="cartStore.toggleCart()"
        >
          <div class="flex justify-between w-full items-center">
             <span>Ver Pedido</span>
             <span class="bg-white/20 px-2 py-0.5 rounded text-sm">{{ cartStore.totalItems }} | {{ formatPrice(cartStore.totalPrice) }}</span>
          </div>
       </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import menuData from '~/data/menu.json'

const { t, locale } = useI18n()
const searchQuery = ref('')
const cartStore = useCartStore()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price)
}

useHead({
  title: t('menu.title', 'Nuestra Carta')
})

const filteredMenu = computed(() => {
  if (!searchQuery.value) return menuData

  const query = searchQuery.value.toLowerCase()
  
  return menuData.map(category => {
    const filteredItems = category.items.filter(item => {
      const nameEs = (item.es || '').toLowerCase()
      const nameZh = (item.zh || '').toLowerCase()
      return nameEs.includes(query) || nameZh.includes(query)
    })
    
    return {
      ...category,
      items: filteredItems
    }
  }).filter(category => category.items.length > 0)
})
</script>
