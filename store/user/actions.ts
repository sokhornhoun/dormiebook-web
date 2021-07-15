import { UserService } from '~/services'
import { ALL, DETAIL } from '~/util/vuex/mutation-types'
import { notifyException } from '~/util'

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
const detail = async ({ commit }: any, id: number) => {
  try {
    const { data } = await userService.find(id)
    commit(DETAIL, data)
  } catch (e) {
    notifyException(e)
  }
}

export default {
  all,
  detail,
}
