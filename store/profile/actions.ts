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
const updateIcon = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  profileService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const resp = await profileService.submit(
      'put',
      `${profileService.endpoint}/update-icon`,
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
export default {
  detail,
  updateIcon,
  update,
}
