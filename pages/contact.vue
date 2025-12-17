<template>
  <div class="py-12 container mx-auto px-4 max-w-4xl">
    <div class="text-center mb-12">
      <h1 class="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
        {{ $t('contact.title', 'Visítanos') }}
      </h1>
      <p class="text-xl text-gray-400">
        {{ $t('contact.subtitle', 'Estamos deseando atenderte') }}
      </p>
    </div>

    <div class="grid md:grid-cols-2 gap-8 mb-12">
      <div class="space-y-8">
        <div class="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-primary-900/50 flex items-center justify-center text-primary-400 shrink-0">
              <UIcon name="i-heroicons-map-pin" class="w-6 h-6" />
            </div>
            <div>
              <h3 class="font-bold text-lg mb-2">Dirección</h3>
              <p class="text-gray-300">Av. de Portugal, 76</p>
              <p class="text-gray-300">37005 Salamanca</p>
              <UButton 
                variant="link" 
                color="primary" 
                to="https://maps.app.goo.gl/BVSTrj1XRsa3C2GD9" 
                target="_blank"  
                class="p-0 mt-2"
              >
                Ver en Google Maps &rarr;
              </UButton>
            </div>
          </div>
        </div>

        <div class="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-primary-900/50 flex items-center justify-center text-primary-400 shrink-0">
              <UIcon name="i-heroicons-clock" class="w-6 h-6" />
            </div>
            <div>
              <h3 class="font-bold text-lg mb-2">Horario</h3>
              <p class="text-gray-300">Lunes - Domingo</p>
              <p class="text-gray-300 font-bold">12:30 - 16:30</p>
              <p class="text-gray-300 font-bold">19:30 - 23:30</p>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4 justify-center">
         <UButton 
          size="xl" 
          color="primary" 
          icon="i-heroicons-phone" 
          block 
          :to="`tel:${config.public.phoneNumber}`"
          class="h-16 text-lg"
        >
          Llamar al Restaurante
        </UButton>
         <UButton 
          size="xl" 
          color="green" 
          icon="i-heroicons-chat-bubble-oval-left" 
          block 
          :to="`https://wa.me/${config.public.phoneNumber}`" 
          target="_blank"
          class="h-16 text-lg"
        >
          Abrir WhatsApp
        </UButton>
        <UButton 
          size="xl" 
          color="gray" 
          variant="outline"
          icon="i-heroicons-map" 
          block 
          to="https://maps.app.goo.gl/BVSTrj1XRsa3C2GD9" 
          target="_blank"
          class="h-16 text-lg"
        >
          Cómo llegar
        </UButton>
      </div>
    </div>

    <MapSection />
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const { t } = useI18n()

useHead({
  title: t('contact.meta_title', 'Contacto | Restaurante Salalà')
})
</script>
