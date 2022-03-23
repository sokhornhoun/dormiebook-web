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
  /*
  * @see https://nuxtjs.org/docs/configuration-glossary/configuration-env
  * **/
  env: {
    PROXY_URI: process.env.PROXY_URI || 'api.v1',
    PROXY_URI_PREFIX: process.env.PROXY_URI_PREFIX || '/api',
    PROXY: process.env.PROXY || 'true',
    API_URL: process.env.API_URL,
    API_KEY: process.env.API_KEY,
    RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY,
    SSE: process.env.SSE || 'false',
    MERCHANT_ID: process.env.COIN_PAYMENTS_IPN_MERCHANT_ID,
  },
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: `%s${process.env.npm_package_title}`,
    title: process.env.npm_package_titl,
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
      {
        src:
          'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit',
      },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~/assets/css/styles.css'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    { src: '~/plugins/components', mode: 'client' },
    { src: '~/plugins/axios' },
    { src: '~/plugins/filters' },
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
    '@nuxtjs/google-fonts',
    '@nuxtjs/moment',
    '@nuxtjs/dotenv'
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    'vue-api-queries/nuxt',
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/auth-next',
    '@nuxtjs/universal-storage',
    'vue-waiting/nuxt',
    '@nuxtjs/recaptcha',
    '@nuxtjs/i18n',
    '@nuxtjs/proxy',
  ],
  i18n,
  auth,
  axios,
  storage,
  waiting,
  recaptcha,
  googleFonts,
  moment,
  dotenv: {
    systemvars: true,
  },
  proxy: {
    '/api/': {
      target: process.env.API_URL,
      pathRewrite: { '^/api/': '' }
    },
    '/api.v1/': {
      target: process.env.API_URL,
      pathRewrite: { '^/api.v1/': process.env.PROXY_URI_PREFIX }
    },
    '/Boomar-assets/': {
      target: `${process.env.API_URL}/upload/file`,
      pathRewrite: { '^/Boomar-assets/': '' }
    }
  },
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    babel: { compact: true },
    publicPath: '/Boomar',
  },
  loading: 'components/pages/Loading.vue',
}
