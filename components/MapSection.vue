<template>
  <div class="relative w-full h-[400px] rounded-xl overflow-hidden border border-gray-800">
    <iframe
      width="100%"
      height="100%"
      frameborder="0"
      style="border:0"
      src="https://maps.google.com/maps?q=Av.+de+Portugal,+76,+37005+Salamanca&t=&z=15&ie=UTF8&iwloc=&output=embed"
      allowfullscreen
    ></iframe>
    
    <div class="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 bg-gray-900/95 backdrop-blur p-5 rounded-xl shadow-2xl border border-gray-800">
      <h3 class="font-bold text-xl text-primary-400 mb-1">Restaurante Salalà</h3>
      <p class="text-sm text-gray-300 mb-4">Av. de Portugal, 76, 37005 Salamanca</p>
      
      <div class="grid grid-cols-2 gap-2">
         <UButton
          size="sm"
          variant="solid"
          color="primary"
          icon="i-heroicons-phone"
          :to="`tel:${config.public.phoneNumber}`"
          block
        >
          Llamar
        </UButton>
         <UButton
          size="sm"
          variant="solid"
          color="green"
          icon="i-heroicons-chat-bubble-oval-left"
          :to="`https://wa.me/${config.public.phoneNumber}`" 
          target="_blank"
          block
        >
          WhatsApp
        </UButton>
      </div>
      <UButton
        size="sm"
        variant="outline"
        color="gray"
        to="https://maps.app.goo.gl/BVSTrj1XRsa3C2GD9"
        target="_blank"
        block
        class="mt-2"
      >
        Cómo llegar (Google Maps)
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
</script>
