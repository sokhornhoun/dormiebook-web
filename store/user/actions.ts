import { UserService } from '~/services'
import { ALL, DETAIL } from '~/util/vuex/mutation-types'
import { notifyException, notifySuccess } from '~/util'

const userService = new UserService()

const all = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(userService)
  }
  try {
    const resp = await userService.all()
    commit(ALL, { items: resp.data.items, pagination: resp.data.pagination })
  } catch (e) {}
}
const detail = async ({ commit }: any, id: string) => {
  try {
    const { data } = await userService.find(id)
    commit(DETAIL, data)
  } catch (e) {
    notifyException(e)
  }
}

const create = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  userService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const resp = await userService.submit(
      'post',
      `${userService.endpoint}/signup/email`,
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

const setPassword = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  userService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const resp = await userService.submit(
      'post',
      `${userService.endpoint}/signup/pass`,
      data
    )
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    return resp
  } catch (e) {
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `create.${waitType}`, {
      root: true,
    })
  }
}

const reminderEmail = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  userService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `reminder.${waitType}`, {
      root: true,
    })
    const resp = await userService.passReset(data)
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    await window.$nuxt.$router.push(window.$nuxt.localePath({ name: 'login' }))
  } catch (e) {
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `reminder.${waitType}`, {
      root: true,
    })
  }
}

const passwordNew = async ({ dispatch }: any, payload: any) => {
  const { waitType = 'loading', data } = payload
  userService.removeParameters(['page', 'limit'])
  try {
    await dispatch('waiting/start', `passwordNew.${waitType}`, {
      root: true,
    })
    const resp = await userService.passNew(data)
    if (resp.success) {
      notifySuccess({ text: resp.message })
      await window.$nuxt.$router.push(window.$nuxt.localePath({ name: 'login' }))
    }
    return resp
  } catch (e) {
    notifyException(e)
  } finally {
    await dispatch('waiting/end', `passwordNew.${waitType}`, {
      root: true,
    })
  }
}

export default {
  all,
  detail,
  create,
  setPassword,
  reminderEmail,
  passwordNew,
}
