import { ADD_WALLET_ADDRESS } from './mutation-types'
import { ProfileService } from '~/services'
import { DETAIL } from '~/util/vuex/mutation-types'
import { notifyException, notifySuccess } from '~/util'

const profileService = new ProfileService()

const detail = async ({ commit }: any) => {
  try {
    const { data } = await profileService.all()
    commit(DETAIL, data)
    return data
  } catch (e) {}
}
const updateIcon = async ({ commit, dispatch }: any, payload: any) => {
  const { waitType = 'loading', json } = payload
  profileService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const { resp, data } = await profileService.submit(
      'put',
      `${profileService.endpoint}/update-icon`,
      json
    )
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    commit(ADD_WALLET_ADDRESS, data)
    return true
  } catch (e) {
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `create.${waitType}`, {
      root: true,
    })
  }
}

const update = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  profileService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const resp = await profileService.submit(
      'put',
      `${profileService.endpoint}`,
      data
    )
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    return true
  } catch (e) {
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `create.${waitType}`, {
      root: true,
    })
  }
}
const changeEmail = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  profileService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const resp = await profileService.submit(
      'put',
      `${profileService.endpoint}/email`,
      data
    )
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    return true
  } catch (e) {
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `create.${waitType}`, {
      root: true,
    })
  }
}

const confirmEmail = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  profileService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const resp = await profileService.submit(
      'put',
      `${profileService.endpoint}/email/confirm`,
      data
    )
    if (resp.success) {
      notifySuccess({ text: resp.message })
      window.$nuxt.$router.push(window.$nuxt.localePath({ name: 'index' }))
    }
    return true
  } catch (e) {
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `create.${waitType}`, {
      root: true,
    })
  }
}
export default {
  detail,
  updateIcon,
  update,
  changeEmail,
  confirmEmail,
}
