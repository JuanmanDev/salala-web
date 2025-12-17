<template>
  <USlideover v-model:open="cart.isCartOpen" side="right" :overlay="true">
    

    <template #content>
      <div class="flex flex-col h-full bg-gray-900 border-l border-gray-800 text-gray-100 w-full max-w-md">
        <div class="p-4 border-b border-gray-800 flex items-center justify-between">
          <h2 class="text-lg font-semibold">{{ $t('cart.title', 'Tu Pedido') }}</h2>
          <UButton color="gray" variant="ghost" icon="i-heroicons-x-mark" @click="cart.isCartOpen = false" />
        </div>

        <div class="flex-grow overflow-y-auto p-4 space-y-4">
          <div v-if="cart.items.length === 0" class="text-center text-gray-500 py-8">
            {{ $t('cart.empty', 'El carrito está vacío') }}
          </div>
          
          <div v-for="item in cart.items" :key="item.item.es" class="flex justify-between items-center bg-gray-800/50 p-3 rounded-lg border border-gray-700">
            <div class="flex-grow">
              <div class="font-medium text-white">{{ item.item[$i18n.locale] }}</div>
              <div class="text-sm text-gray-400">{{ formatPrice(item.item.price) }}</div>
            </div>
            <div class="flex items-center gap-3 bg-gray-900 rounded-lg p-1 border border-gray-700">
              <UButton size="xs" color="gray" variant="ghost" icon="i-heroicons-minus" @click="cart.removeItem(item.item)" />
              <span class="w-6 text-center font-bold">{{ item.quantity }}</span>
              <UButton size="xs" color="gray" variant="ghost" icon="i-heroicons-plus" @click="cart.addItem(item.item)" />
            </div>
          </div>
        </div>

        <div class="p-4 border-t border-gray-800 bg-gray-900">
          <div class="flex justify-between mb-4 text-lg font-bold">
            <span>Total</span>
            <span class="text-primary-400">{{ formatPrice(cart.totalPrice) }}</span>
          </div>
          
          <UButton
            block
            size="xl"
            color="success"
            icon="i-heroicons-chat-bubble-left-right"
            :to="whatsappLink"
            target="_blank"
            :disabled="cart.items.length === 0"
          >
            {{ $t('cart.checkout', 'Pedir por WhatsApp') }}
          </UButton>
        </div>
      </div>
    </template>
  </USlideover>
</template>

<script setup lang="ts">
const cart = useCartStore()

const config = useRuntimeConfig()

const whatsappLink = computed(() => {
  return `https://wa.me/${config.public.phoneNumber}?text=${cart.whatsAppMessage}`
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price)
}
</script>
