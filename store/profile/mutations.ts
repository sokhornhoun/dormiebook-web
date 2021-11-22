import {
  ADD_WALLET_ADDRESS,
  UPDATE_ICON,
  PROFILE_DETAIL,
  UPDATE,
} from './mutation-types'
import { ALL, DETAIL } from '~/util/vuex/mutations'
export default {
  ALL,
  DETAIL,
  [PROFILE_DETAIL](state: any, payload: any) {
    state.detail = payload
    state.wallet = payload.wallet
  },
  [ADD_WALLET_ADDRESS](state: any, data: any) {
    state.wallet = data
  },
  [UPDATE_ICON](state: any, data: any) {
    state.detail.icon = data.icon
  },
  [UPDATE](state: any, data: any) {
    state.detail = data
  },
}
