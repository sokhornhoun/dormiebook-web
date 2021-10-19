import { notifyException, notifySuccess } from '~/util'

const auth = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  try {
    await dispatch('waiting/start', `authentication.${waitType}`, {
      root: true,
    })
    await window.$nuxt.$auth.loginWith('local', { data })
    notifySuccess({ text: 'User login Success ' })
    return true
  } catch (e) {
    notifyException(e)
    // if (e.request.status !== 422) {
    //
    // }
  } finally {
    await dispatch('waiting/end', `authentication.${waitType}`, {
      root: true,
    })
  }
}

export default {
  auth,
}
