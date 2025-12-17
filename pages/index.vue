<template>
  <div>
    <!-- Hero Section -->
    <div class="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img src="/images/20.jpg" alt="Hero Background" class="w-full h-full object-cover opacity-50" />
        <div class="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent"></div>
      </div>
      
      <div class="relative z-10 text-center px-4 max-w-3xl mx-auto space-y-6">
        <h1 class="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-white via-primary-200 to-primary-400 bg-clip-text text-transparent animate-fade-in-up">
          Restaurante Salalà
        </h1>
        <p class="text-xl md:text-2xl text-gray-300 font-light">
          {{ $t('hero.subtitle', 'Auténtica cocina china en el corazón de Salamanca') }}
        </p>
        <div class="pt-4 flex gap-4 justify-center">
          <UButton size="xl" color="primary" variant="solid" @click="scrollToMenu">
            {{ $t('hero.cta', 'Ver Menú') }}
          </UButton>
          <UButton size="xl" color="gray" variant="ghost" :to="`https://wa.me/${config.public.phoneNumber}`" target="_blank" icon="i-heroicons-chat-bubble-left-right">
            WhatsApp
          </UButton>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 space-y-24 pb-24">
      <!-- Menu Preview Section -->
      <div id="menu" class="scroll-mt-24">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold mb-4">{{ $t('menu.title', 'Nuestra Carta') }}</h2>
          <p class="text-gray-400 max-w-2xl mx-auto mb-8">
            {{ $t('menu.description', 'Descubre nuestros platos tradicionales elaborados con ingredientes frescos y especias auténticas.') }}
          </p>
           <UButton size="xl" color="primary" variant="soft" to="/menu">
            {{ $t('hero.cta', 'Ver Menú Completo') }}  &rarr;
          </UButton>
        </div>

        <!-- Show only first 2 categories or specific highlights -->
        <!-- Show only first 2 categories or specific highlights -->
        <MenuSection 
          v-for="category in menuData.slice(0, 2)" 
          :key="category.slug"
          :title="category.name[$i18n.locale]"
          :items="category.items.slice(0, 6)"
          variant="carousel"
        />
        
        <div class="text-center mt-12">
           <UButton size="xl" color="primary" variant="solid" to="/menu" class="px-12 py-4 shadow-xl ring-4 ring-primary-900/50" :ui="{ rounded: 'rounded-full' }">
            {{ $t('hero.cta_full', 'Ver Toda la Carta') }}
            <UIcon name="i-heroicons-arrow-right" class="ml-2 w-6 h-6" />
          </UButton>
        </div>
      </div>

      <!-- Reviews Section -->
      <div class="bg-gray-900/50 -mx-4 px-4 py-24 rounded-3xl border border-gray-800/50">
        <div class="text-center mb-16 px-4">
          <h2 class="text-4xl font-bold mb-4">{{ $t('reviews.title', 'Lo que dicen nuestros clientes') }}</h2>
          <div class="flex justify-center text-yellow-500 gap-1 mb-2">
            <UIcon name="i-heroicons-star-solid" v-for="i in 5" :key="i" class="w-6 h-6" />
          </div>
          <p class="text-gray-400">4.9/5 en Google Reviews</p>
        </div>

        <UCarousel 
          ref="reviewsCarousel"
          v-slot="{ item }" 
          :items="reviewsData" 
          :ui="{ item: 'basis-full md:basis-1/2 lg:basis-1/3' }"
          class="w-full"
          indicators
          arrows
        >
          <div class="p-2 h-full">
            <ReviewCard :review="item" class="h-full" />
          </div>
        </UCarousel>
      </div>

      <!-- Location Section -->
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <h2 class="text-4xl font-bold">{{ $t('location.title', 'Visítanos') }}</h2>
          <p class="text-gray-400 text-lg leading-relaxed">
            Te esperamos en nuestro local para ofrecerte una experiencia gastronómica única. 
            Ambiente acogedor, servicio atento y los mejores sabores de Sichuan.
          </p>
          
          <div class="space-y-4">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-primary-900/50 flex items-center justify-center text-primary-400 shrink-0">
                <UIcon name="i-heroicons-map-pin" class="w-6 h-6" />
              </div>
              <div>
                <h3 class="font-bold mb-1">Dirección</h3>
                <p class="text-gray-400">Av. de Portugal, 76, 37005 Salamanca</p>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-primary-900/50 flex items-center justify-center text-primary-400 shrink-0">
                <UIcon name="i-heroicons-clock" class="w-6 h-6" />
              </div>
              <div>
                <h3 class="font-bold mb-1">Horario</h3>
                <p class="text-gray-400">Lun - Dom: 12:30 - 16:30, 19:30 - 23:30</p>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-primary-900/50 flex items-center justify-center text-primary-400 shrink-0">
                <UIcon name="i-heroicons-phone" class="w-6 h-6" />
              </div>
              <div>
                <h3 class="font-bold mb-1">Teléfono</h3>
                <p class="text-gray-400">{{ formatPhoneNumber(config.public.phoneNumber) }}</p>
                
                <div class="grid grid-cols-2 gap-4 mt-2">
                  <UButton 
                    size="lg" 
                    color="primary" 
                    icon="i-heroicons-phone" 
                    block 
                    :to="`tel:${config.public.phoneNumber}`"
                  >
                    Llamar
                  </UButton>
                  <UButton 
                    size="lg" 
                    color="green" 
                    icon="i-heroicons-chat-bubble-oval-left" 
                    block 
                    :to="`https://wa.me/${config.public.phoneNumber}`" 
                    target="_blank"
                  >
                    WhatsApp
                  </UButton>
                </div>
              </div>
             </div>
          </div>
        </div>
        
        <div class="space-y-6">
          <div class="space-y-6">
          <MapSection />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import menuData from '~/data/menu.json'
import reviewsData from '~/data/reviews.json'
// const menuData: any[] = []
// const reviewsData: any[] = []

const reviewsCarousel = ref()

onMounted(() => {
  setInterval(() => {
    if (!reviewsCarousel.value) return
    
    if (reviewsCarousel.value.page === reviewsCarousel.value.pages) {
      return reviewsCarousel.value.select(0)
    }
    reviewsCarousel.value.next()
  }, 5000)
})

const config = useRuntimeConfig()

const formatPhoneNumber = (phone: string) => {
  if (phone.startsWith('34')) {
    return `+34 ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}`
  }
  return phone
}

const scrollToMenu = () => {
  const el = document.getElementById('menu')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}
</style>
