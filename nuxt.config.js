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
    merchantId: process.env.COIN_PAYMENTS_IPN_MERCHANT_ID,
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
      {
        type: 'text/javascript',
        src:
          'https://cdn.jsdelivr.net/gh/lewis-kori/vue-google-translate@main/src/utils/translatorRegex.js',
      },
      {
        type: 'text/javascript',
        src:
          'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit',
      },
      {
        type: 'text/javascript',
        innerHTML: `function googleTranslateElementInit() {
          new google.translate.TranslateElement({
          pageLanguage: 'ja',
          includedLanguages:'ja,en,zh-CN'
          }, 'google_translate_element');
          setTimeout(function(){
          var select = document.querySelector('select.goog-te-combo');
          select.value    = "ja";
          select.dispatchEvent(new Event('change'));
          },1000)
        }`,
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
  ],
  i18n,
  auth,
  axios,
  storage,
  waiting,
  recaptcha,
  googleFonts,
  moment,
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    babel: { compact: true },
    publicPath: '/Boomar',
  },
  loading: 'components/pages/Loading.vue',
}
