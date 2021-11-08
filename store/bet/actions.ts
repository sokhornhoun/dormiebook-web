import { BetService } from '~/services'
import { notifyException, notifySuccess } from '~/util'
import { ALL } from '~/util/vuex/mutation-types'

const betService = new BetService()

const all = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(betService)
  }
  try {
    const resp = await betService.getBetHistory()
    commit(ALL, { items: resp.data.items, pagination: resp.data.pagination })
  } catch (e) {
    notifyException(e)
  }
}

const betPoint = async ({ commit }: any, payload: any) => {
  const { data } = payload
  try {
    const { message } = await betService.post(data)
    notifySuccess({ text: message })
  } catch (e) {
    notifyException(e)
  }
}

export default {
  all,
  betPoint,
}
