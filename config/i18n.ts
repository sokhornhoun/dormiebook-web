let locales = [
  {
    code: 'en',
    file: 'en/index.ts',
    name: 'English',
    iso: 'en-US',
  },
  {
    code: 'ja',
    file: 'ja/index.ts',
    name: '日本',
    iso: 'ja-JP',
  },
]
if (process.env.APP_LANGES) {
  locales = locales.filter(
    (local) => process.env.APP_LANGES || ''.split(',').includes(local.code)
  )
}
export default {
  locales,
  nuxtI18n: {
    messages: [],
  },
  strategy: 'no_prefix',
  defaultLocale: process.env.LOCALE || 'ja',
  lazy: true,
  vueI18n: {
    fallbackLocale: 'ja',
    messages: {},
  },
  langDir: 'locales/',
  vueI18nLoader: true,
  vuex: {
    moduleName: 'i18n',
    syncLocale: true,
    syncMessages: true,
    syncRouteParams: true,
  },
  detectBrowserLanguage: false,
  /*
  detectBrowserLanguage: {
    useCookie: true,
    cookieDomain: null,
    cookieKey: 'i18n_redirected',
    alwaysRedirect: true,
    fallbackLocale: null,
  },
   */
}
