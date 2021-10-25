const locales = [
  {
    code: 'en',
    file: 'en/index.ts',
    name: 'English',
    iso: 'en-US',
    flag: 'us',
  },
  {
    code: 'ja',
    file: 'ja/index.ts',
    name: '日本',
    iso: 'ja-JP',
    flag: 'jp',
  },
]
const locale = process.env.LOCALE || 'ja'
export default {
  locales,
  strategy: 'no_prefix',
  defaultLocale: locale,
  lazy: true,
  vueI18n: {
    fallbackLocale: locale,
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
}
