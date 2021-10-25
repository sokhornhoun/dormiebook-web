import { UserService } from '~/services'
import { ALL } from '~/util/vuex/mutation-types'
import { notifyException } from '~/util'

const userService = new UserService()

const all = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(userService)
  }
  try {
    const { data } = await userService.getPointHistory()
    commit(ALL, data)
  } catch (e) {
    notifyException(e)
  }
}

export default {
  all,
}
