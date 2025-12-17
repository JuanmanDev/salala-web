<template>
  <div class="py-12">
    <div class="flex items-center gap-4 mb-8">
      <h2 class="text-3xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
        {{ title }}
      </h2>
      <div class="h-px bg-gray-800 flex-grow"></div>
    </div>
    
    <div v-if="variant === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <MenuItem v-for="item in items" :key="item.es || item.zh" :item="item" />
    </div>
    
    <UCarousel 
      v-else 
      ref="carouselRef"
      v-slot="{ item }" 
      :items="items" 
      :ui="{ item: 'basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4' }"
      class="w-full"
      indicators
      arrows
    >
      <div class="p-2 h-full">
        <MenuItem :item="item" class="h-full" />
      </div>
    </UCarousel>
  </div>
</template>

<script setup lang="ts">
const carouselRef = ref()

onMounted(() => {
  if (props.variant === 'carousel') {
    setInterval(() => {
      if (!carouselRef.value) return
      
      if (carouselRef.value.page === carouselRef.value.pages) {
        return carouselRef.value.select(0)
      }
      carouselRef.value.next()
    }, 4000)
  }
})

const props = withDefaults(defineProps<{
  title: string
  items: any[]
  variant?: 'grid' | 'carousel'
}>(), {
  variant: 'grid'
})
</script>
