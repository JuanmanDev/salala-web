<template>
  <div class="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-primary-500/50 transition-all duration-300 flex flex-col h-full">
    <!-- Image -->
    <div v-if="!imageError" class="h-48 bg-gray-800 relative overflow-hidden">
        <img 
            :src="`/images/${Math.floor(Math.random() * 80) + 1}.jpg`" 
            alt="Plate" 
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100"
            @error="imageError = true"
        /> 
       <div class="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-80"></div>
       <div class="absolute bottom-3 left-3 right-3 flex justify-between items-end">
         <span class="font-bold text-xl text-primary-400">{{ formatPrice(item.price) }}</span>
       </div>
    </div>
    <div v-else class="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
         <span class="font-bold text-xl text-primary-400">{{ formatPrice(item.price) }}</span>
    </div>

    <div class="p-4 flex-grow flex flex-col">
      <h3 class="font-bold text-lg mb-1 group-hover:text-primary-400 transition-colors">{{ item[$i18n.locale] }}</h3>
      <p class="text-gray-500 text-sm mb-4 line-clamp-2" v-if="$i18n.locale === 'es' && item.zh">{{ item.zh }}</p>
      <p class="text-gray-500 text-sm mb-4 line-clamp-2" v-if="$i18n.locale === 'zh' && item.es">{{ item.es }}</p>
      
      <div class="mt-auto pt-4">
        <div v-if="cartQuantity > 0" class="flex items-center justify-between bg-gray-800 rounded-lg p-1 border border-primary-500/30">
          <UButton size="sm" color="neutral" variant="ghost" icon="i-heroicons-minus" @click="cart.removeItem(item)" />
          <span class="font-bold text-lg w-8 text-center">{{ cartQuantity }}</span>
          <UButton size="sm" color="neutral" variant="ghost" icon="i-heroicons-plus" @click="cart.addItem(item)" />
        </div>
        <UButton 
          v-else
          block 
          color="primary" 
          variant="solid" 
          icon="i-heroicons-shopping-bag"
          @click="cart.addItem(item)"
        >
          {{ $t('menu.add', 'Añadir') }}
        </UButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  item: any
}>()

const cart = useCartStore()
const imageError = ref(false)

const cartQuantity = computed(() => {
  const cartItem = cart.items.find((i: any) => i.item.es === props.item.es)
  return cartItem ? cartItem.quantity : 0
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price)
}
</script>
