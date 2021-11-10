import { ADD_WALLET_ADDRESS } from './mutation-types'
import { ALL, DETAIL } from '~/util/vuex/mutations'
export default {
  ALL,
  DETAIL,
  [ADD_WALLET_ADDRESS](state: any, data: any) {
    state.wallet = data
  },
}
