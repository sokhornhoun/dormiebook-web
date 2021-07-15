import en from 'vuetify/src/locale/en'
import config from './config'
const { i18n, axios, auth, storage, waiting, vuetifyDialog, recaptcha } = config
export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: false,

  // Target: https://go.nuxtjs.dev/config-target
  target: 'static',
  router: {
    base: process.env.ROUTE_BASE ? `/${process.env.ROUTE_BASE}/` : '',
    middleware: ['auth'],
  },
  server: {
    port: process.env.PORT || 8000,
    host: process.env.HOST || 'localhost',
  },
  publicRuntimeConfig: {
    axios: {
      baseURL: process.env.PROXY === 'true' ? '/api' : process.env.API_URL,
    },
    apiKey: process.env.API_KEY,
    recaptcha: {
      siteKey: process.env.RECAPTCHA_SITE_KEY,
    },
  },
  privateRuntimeConfig: {
    apiKey: process.env.API_KEY,
  },
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: `%s - ${process.env.npm_package_title}`,
    title: process.env.npm_package_titl,
    htmlAttrs: {
      lang: 'en',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~/assets/scss/theme.scss'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    // { src: '~/plugins/composition-api'},
    { src: '~/plugins/components', mode: 'client' },
    { src: '~/plugins/axios' },
    { src: '~/plugins/filters' },
    { src: '~/plugins/directives' },
    { src: '~/plugins/injects' },
    { src: '~/plugins/notification' },
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/typescript
    '@nuxt/typescript-build',
    // https://go.nuxtjs.dev/stylelint
    '@nuxtjs/stylelint-module',
    'nuxt-i18n',
    '@nuxtjs/date-fns',
    // https://go.nuxtjs.dev/vuetify
    [
      '@nuxtjs/vuetify',
      {
        customVariables: ['~/assets/scss/vuetify/variables/_index.scss'],
        optionsPath: '~/configs/vuetify.ts',
        treeShake: true,
        defaultAssets: {
          font: false,
        },
        lang: {
          locales: { en },
          current: 'en',
        },
      },
    ],
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    'vue-api-queries/nuxt',
    '@nuxtjs/axios',
    '@nuxtjs/auth-next',
    // https://go.nuxtjs.dev/content
    '@nuxt/content',
    '@nuxtjs/universal-storage',
    'vue-waiting/nuxt',
    'vuetify-dialog/nuxt',
    '@nuxtjs/recaptcha',
  ],
  i18n,
  auth,
  axios,
  storage,
  waiting,
  vuetifyDialog,
  recaptcha,
  // Content module configuration: https://go.nuxtjs.dev/config-content
  content: {},

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},
}
