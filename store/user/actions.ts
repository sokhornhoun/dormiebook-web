import { UserService } from '~/services'
import { ALL } from '~/util/vuex/mutation-types'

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

export default {
  all
}
