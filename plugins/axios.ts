import Vue from 'vue'
import { AxiosRequestConfig, AxiosError } from 'axios'
import { isUndefined, get } from 'lodash'
import { Context } from '@nuxt/types'

export default function (ctx: Context) {
  Object.assign(ctx, {
    $dialog: Vue.prototype.$dialog,
  })
  const {
    app,
    $axios,
    $dialog,
    $config: { apiKey },
  } = ctx
  $axios.onRequest((config: AxiosRequestConfig) => {
    if (isUndefined(config.headers.common)) {
      Object.assign(config.headers, { common: {} })
    }
    config.headers.common.Accept = 'application/json;api.v=1'
    config.headers.common['Accept-Language'] = app.i18n.locale || 'en'
    config.headers.common['x-api-key'] = apiKey
    config.headers.common.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  })
  $axios.onError((error: AxiosError) => {
    const { response } = error
    const code = response && response.status
    if (code !== 422) {
      $dialog.notify
        .error(
          get(
            error?.response?.data,
            'error',
            app.i18n.t('error.unexpectedError')
          )
        )
        .then(() => {})
    }
  })
}
