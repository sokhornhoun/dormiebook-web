import { ALL } from '~/util/vuex/mutations'
import {
  NEWEST,
  NEAREST_DEADLINE,
  BETS,
  BET_POINTS,
  DETAIL,
} from './mutation-types'
import { OddUtil } from '~/util'

export default {
  ALL,
  [DETAIL](state: any, payload: any) {
    state.detail = payload
    state.detail.oddOfItemA = OddUtil.betRatePercentNumber(
      parseInt(payload.numberOfBetsA),
      parseInt(payload.numberOfParticipants)
    )
    state.detail.oddOfItemB = OddUtil.betRatePercentNumber(
      parseInt(payload.numberOfBetsB),
      parseInt(payload.numberOfParticipants)
    )
  },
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
    state.detail.numberOfParticipants += 1
    if (payload.betItem === 'A') {
      state.detail.numberOfBetsA += 1
    } else if (payload.betItem === 'B') {
      state.detail.numberOfBetsB += 1
    }
    state.detail.oddOfItemA = OddUtil.betRatePercentNumber(
      state.detail.numberOfBetsA,
      state.detail.numberOfParticipants
    )
    state.detail.oddOfItemB = OddUtil.betRatePercentNumber(
      state.detail.numberOfBetsB,
      state.detail.numberOfParticipants
    )
  },
}
