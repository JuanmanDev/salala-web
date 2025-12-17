<template>
  <footer class="bg-gray-950 border-t border-gray-800 py-12 mt-12">
    <div class="container mx-auto px-4">
      <div class="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
        <div class="text-center md:text-left">
          <div class="text-2xl font-bold mb-2 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Salalà
          </div>
          <div class="flex items-center gap-2 text-gray-400 group cursor-pointer" @click="copyAddress">
             <span>Av. de Portugal, 76, 37005 Salamanca</span>
             <UIcon name="i-heroicons-clipboard" class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <div class="flex flex-col gap-1 mt-4">
            <a :href="`tel:${config.public.phoneNumber}`" class="block text-xl font-bold text-white hover:text-primary-400 transition-colors">
              {{ formatPhoneNumber(config.public.phoneNumber) }}
            </a>
            <a :href="`https://wa.me/${config.public.phoneNumber}`" target="_blank" class="text-green-500 hover:text-green-400 text-sm flex items-center gap-1">
              <UIcon name="i-heroicons-chat-bubble-left-right" class="w-4 h-4" />
              Abrir WhatsApp
            </a>
          </div>
        </div>

        <div class="flex flex-col items-center md:items-end gap-4">
           <div class="flex gap-2">
             <UButton
              v-for="color in ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose']" 
              :key="color"
              :color="color"
              variant="solid"
              size="xs"
              :ui="{ rounded: 'rounded-full' }"
              class="w-4 h-4 p-0 block md:hidden" 
              @click="appConfig.ui.primary = color"
             />
              <!-- Simplified Color Picker for Desktop -->
             <UPopover mode="hover">
               <UButton color="neutral" variant="ghost" icon="i-heroicons-paint-brush" />
               <template #panel>
                 <div class="p-2 grid grid-cols-5 gap-1">
                    <UButton
                      v-for="color in ['red', 'orange', 'green', 'blue', 'violet']" 
                      :key="color"
                      :color="color"
                      variant="solid"
                      size="xs"
                      :ui="{ rounded: 'rounded-full' }"
                      class="w-6 h-6 p-0"
                      @click="appConfig.ui.primary = color"
                    />
                 </div>
               </template>
             </UPopover>
             
             <UButton 
               :icon="colorMode.value === 'dark' ? 'i-heroicons-moon' : 'i-heroicons-sun'"
               color="neutral" 
               variant="ghost"
               @click="colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'"
             />
           </div>
           
           <div class="flex gap-4">
            <a href="https://maps.app.goo.gl/BVSTrj1XRsa3C2GD9" target="_blank" class="text-gray-500 hover:text-primary-400 text-sm">
              Google Maps
            </a>
           </div>
        </div>
      </div>

      <div class="border-t border-gray-900 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between text-xs text-gray-600">
        <p>&copy; {{ new Date().getFullYear() }} Restaurante Salalà. Todos los derechos reservados.</p>
        <p>Designed with <UIcon name="i-heroicons-heart" class="w-3 h-3 inline text-red-500" /> in Salamanca</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const appConfig = useAppConfig()
const colorMode = useColorMode()

const formatPhoneNumber = (phone: string) => {
  if (phone.startsWith('34')) {
    return `+34 ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}`
  }
  return phone
}

const copyAddress = () => {
  navigator.clipboard.writeText('Av. de Portugal, 76, 37005 Salamanca')
  // Could add a toast here
}
</script>
