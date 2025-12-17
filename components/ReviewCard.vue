<template>
  <div class="bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-primary-500/50 transition-colors duration-300">
    <div class="flex items-center gap-2 mb-4">
      <div class="flex text-yellow-500">
        <UIcon name="i-heroicons-star-solid" v-for="i in 5" :key="i" class="w-5 h-5" :class="i <= review.rating ? 'text-yellow-500' : 'text-gray-700'" />
      </div>
      <span class="text-xs font-medium text-gray-500 bg-gray-800 px-2 py-1 rounded">{{ review.source }}</span>
    </div>
    
    <p class="text-gray-300 mb-4 text-sm leading-relaxed line-clamp-4">"{{ review.text }}"</p>
    
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-xs font-bold">
        {{ review.author.charAt(0) }}
      </div>
      <span class="font-medium text-sm text-gray-200">{{ review.author }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  review: {
    author: string
    rating: number
    text: string
    source: string
  }
}>()
</script>
