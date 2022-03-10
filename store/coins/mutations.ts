import { EXCHANGE } from './mutation-types'
export default {
  [EXCHANGE](state: any, payload: any) {
    state.exchange = payload
  },
}
