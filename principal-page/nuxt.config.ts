// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/image', '@nuxt/fonts', '@nuxt/a11y', '@nuxtjs/i18n'],
  // a11y: { enabled: false }, colocar cuando se quiera probar en telefono
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/colors.css', '~/assets/css/size.css', '~/assets/css/styles.css'],
})
