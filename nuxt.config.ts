// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // srcDir: '.',
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxtjs/i18n', '@pinia/nuxt'],
  i18n: {
    locales: [
      { code: 'es', file: 'es.json', name: 'Español' },
      { code: 'zh', file: 'zh.json', name: '中文' }
    ],
    defaultLocale: 'es',
    // lazy: true,
    langDir: 'locales',
    strategy: 'prefix_except_default'
  },
  colorMode: {
    preference: 'dark'
  },
  runtimeConfig: {
    public: {
      phoneNumber: '+34681888834'
    }
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' }
  }
})
