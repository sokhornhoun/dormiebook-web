import { EXCHANGE, DEPOSIT, WITHDRAWAL } from './mutation-types'
import { ALL } from '~/util/vuex/mutations'
export default {
  ALL,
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
