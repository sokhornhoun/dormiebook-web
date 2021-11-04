import { notifyException,  isValidJson, parseLodash } from '~/util'
import { Validator } from 'laravel-vue-form-validator'

const auth = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  try {
    await dispatch('waiting/start', `authentication.${waitType}`, {
      root: true,
    })
    await window.$nuxt.$auth.loginWith('local', { data })
    return true
  } catch (e) {
    const response: any = {}
    // @ts-ignore
    window.$nuxt.$errors.flush()
    if (isValidJson(e.request.response)) {
      Object.assign(response, parseLodash(e.request.response))
      if (response && response.errors) {
        // @ts-ignore
        Validator.fill(response.errors)
      }
    }
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `authentication.${waitType}`, {
      root: true,
    })
  }
}

export default {
  auth,
}
