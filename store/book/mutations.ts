import { ALL, DETAIL } from '~/util/vuex/mutations'
import { NEWEST, NEAREST_DEADLINE, BETS, BET_POINTS } from './mutation-types'

export default {
  ALL,
  DETAIL,
  [NEWEST](state: any, payload: any) {
    const { items, pagination } = payload
    state.newest = items
    state.newestPagination = pagination
  },
  [NEAREST_DEADLINE](state: any, payload: any) {
    const { items, pagination } = payload
    state.nearestDeadline = items
    state.nearestDeadlinePagination = pagination
  },
  [BETS](state: any, payload: any) {
    const { items, pagination } = payload
    state.bets = items
    state.betsPagination = pagination
  },
  [BET_POINTS](state: any, payload: any) {
    state.detail.totalBetAmount += parseFloat(payload.betAmount)
  }
}
