// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: ['@pinia/nuxt', '@nuxt/eslint', '@nuxtjs/tailwindcss', 'pinia-plugin-persistedstate'],

  ssr: true,

  typescript: {
    strict: true,
    typeCheck: false,
  },

  pinia: {
    storesDirs: ['./stores/**', './app/stores/**'],
  },
})
