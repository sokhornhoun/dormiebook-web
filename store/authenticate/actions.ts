import { notifyException } from '~/util'

const auth = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  try {
    await dispatch('waiting/start', `authentication.${waitType}`, {
      root: true,
    })
    await window.$nuxt.$auth.loginWith('local', { data })
    return true
  } catch (e) {
    if (e.request.status !== 422) {
      notifyException(e)
    }
  } finally {
    await dispatch('waiting/end', `authentication.${waitType}`, {
      root: true,
    })
  }
}

export default {
  auth,
}
