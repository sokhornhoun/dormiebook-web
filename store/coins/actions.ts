import { EXCHANGE } from './mutation-types'
import { CoinService } from '~/services'
import { notifyException, notifySuccess } from '~/util'

const coinService = new CoinService()

export const exchange = async ({ commit }: any, payload: any) => {
  const { data } = payload
  try {
    const resp = await coinService.exchange(data)
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    commit(EXCHANGE, resp.data)
    return resp
  } catch (e) {
    notifyException(e)
  }
}

export default {
  exchange,
}
