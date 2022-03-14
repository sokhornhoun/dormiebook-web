import { EXCHANGE, DEPOSIT, WITHDRAWAL } from './mutation-types'
import { CoinService } from '~/services'
import { notifyException, notifySuccess } from '~/util'
import { ALL } from '~/util/vuex/mutation-types'

const coinService = new CoinService()

export const exchange = async ({ commit }: any, payload: any) => {
  const { data } = payload
  try {
    const resp = await coinService.exchange(data)
    if (resp.success) {
      commit(EXCHANGE, resp.data)
      return resp
    }
  } catch (e) {
    notifyException(e)
  }
}

export const deposit = async ({ commit }: any, payload: any) => {
  const { data } = payload
  try {
    const resp = await coinService.deposit(data)
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    commit(DEPOSIT, resp.data)
    return resp
  } catch (e) {
    notifyException(e)
  }
}

export const withdrawal = async ({ commit }: any, payload: any) => {
  const { data } = payload
  try {
    const resp = await coinService.withdrawal(data)
    if (resp.success) {
      notifySuccess({ text: resp.message })
    }
    commit(WITHDRAWAL, resp.data)
    return resp
  } catch (e) {
    notifyException(e)
  }
}

const rate = async ({ commit }: any, payload: any) => {
  try {
    const resp = await coinService.rate(payload)
    commit(ALL, resp.data)
    return resp
  } catch (e) {
    return null
  }
}

export default {
  exchange,
  deposit,
  withdrawal,
  rate,
}
