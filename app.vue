<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Restaurante Salalà` : 'Restaurante Salalà - Salamanca'
  },
  meta: [
    { name: 'description', content: 'Auténtica cocina china en el corazón de Salamanca. Especialidades de Sichuan, arroces, tallarines y opciones vegetarianas.' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', type: 'image/png', href: '/favicon.ico' } // Assuming default favcion or none
  ]
})
</script>
