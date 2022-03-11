import { EXCHANGE, DEPOSIT, WITHDRAWAL } from './mutation-types'
export default {
  [EXCHANGE](state: any, payload: any) {
    state.exchange = payload
  },
  [DEPOSIT](state: any, payload: any) {
    state.deposit = payload
  },
  [WITHDRAWAL](state: any, payload: any) {
    state.withdrawal = payload
  },
}
