// https://nuxt.com/docs/api/configuration/nuxt-config
import { ThemePreset, LocalePreset } from './primevue.theme';
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Global page headers
  app: {
    head: {
      title: 'LSG',
      titleTemplate: '',
      htmlAttrs: {
        lang: 'pt-br',
      },
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=5',
        },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'language', content: `pt-br` },
        { name: 'theme-color', content: '#ffffff' },
        { name: 'theme-color', content: '#18181b', media: '(prefers-color-scheme: dark)' },
      ],
    },
  },

  modules: [
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/icon',
    '@primevue/nuxt-module',
    '@nuxtjs/tailwindcss',
  ],

  // PrimeVue configuration
  primevue: {
    options: {
      locale: LocalePreset,
      theme: {
        preset: ThemePreset,
        options: {
          darkModeSelector: '.app-dark',
        },
      },
    },
  },

  //Imports configuration
  imports: {
    imports: [
      {
        from: '@primevue/forms/resolvers/zod',
        name: 'zodResolver',
      },
    ],
  },

  // @nuxt/fonts Configuration
  fonts: {
    families: [
      {
        name: 'Montserrat',
        provider: 'google',
        weights: [400, 500, 600, 700],
      },
    ],
  },

  // @nuxt/icon Configuration
  icon: {
    customCollections: [
      {
        prefix: 'icons',
        dir: './public/icons',
      },
    ],
  },

  //Vite configuration
  vite: {
    optimizeDeps: {
      include: ['maska/vue', 'vue3-toastify', 'zod'],
    },
  },
})
