import config from './config'
const {
  i18n,
  axios,
  auth,
  storage,
  waiting,
  recaptcha,
  googleFonts,
  moment,
} = config
export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: false,

  // Target: https://go.nuxtjs.dev/config-target
  target: 'static',
  router: {
    base: process.env.ROUTE_BASE ? `/${process.env.ROUTE_BASE}/` : '',
    // middleware: ['auth'],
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
    sse: process.env.SSE || 'false',
    apiUrl: process.env.PROXY === 'true' ? '/api' : process.env.API_URL,
  },
  privateRuntimeConfig: {
    apiKey: process.env.API_KEY,
  },
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: `%s${process.env.npm_package_title}`,
    title: process.env.npm_package_titl,
    htmlAttrs: {
      lang: 'ja',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    script: [
      {
        src: '/js/libraries.js',
      },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~/assets/css/styles.css'],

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
    '@nuxtjs/date-fns',
    '@nuxtjs/google-fonts',
    '@aceforth/nuxt-optimized-images',
    '@nuxtjs/moment',
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // 'laravel-vue-form-validator/nuxt',
    'vue-api-queries/nuxt',
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/auth-next',
    '@nuxtjs/universal-storage',
    'vue-waiting/nuxt',
    '@nuxtjs/recaptcha',
    // 'bootstrap-vue/nuxt',
    '@nuxtjs/i18n',
  ],
  i18n,
  auth,
  axios,
  storage,
  waiting,
  recaptcha,
  googleFonts,
  moment,
  // bootstrapVue,
  optimizedImages: {
    optimizeImages: true,
  },
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    babel: { compact: true },
    publicPath: '/Boomar',
  },
  loading: 'components/pages/Loading.vue',
}
