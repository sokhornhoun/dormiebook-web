import Vue from 'vue'
import { AxiosRequestConfig, AxiosError } from 'axios'
import { isUndefined } from 'lodash'
import { Context } from '@nuxt/types'
import { notify, NotifyType, notifyException } from '~/util'

export default function (ctx: Context) {
  Object.assign(ctx, {
    $dialog: Vue.prototype.$dialog,
  })
  const {
    app,
    $axios,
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
    const code = error.response && error.response.status
    const status = [400, 422]
    if (!error.response) {
      notify({
        type: NotifyType.ERROR,
        text: 'Please check your internet connection.',
      })
    } else if (error.response?.status === 429) {
      notify({ type: NotifyType.ERROR, text: error.response.data.message })
    } else if (code === 401) {
      app.$auth.reset()
      app.localePath({ name: 'login' })
    } else if (code === 404) {
      ctx.error({ statusCode: 404, message: 'Page not found'})
    } else if (code === 500) {
      ctx.error({ statusCode: 500, message: 'Internal Server Error'})
    } else if (status.filter((s) => s === code).length === 0) {
      notifyException(error)
      ctx.error({ statusCode: code || 500, message: 'Server Error'})
    }
  })
}
