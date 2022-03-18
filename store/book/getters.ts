export default {
  all: (state: { all: any }) => state.all,
  pagination: (state: { pagination: any }) => state.pagination,
  detail: (state: { detail: any }) => state.detail,
  newest: (state: { newest: any }) => state.newest,
  newestPagination: (state: { newestPagination: any }) =>
    state.newestPagination,
  nearestDeadline: (state: { nearestDeadline: any }) => state.nearestDeadline,
  nearestDeadlinePagination: (state: { nearestDeadlinePagination: any }) =>
    state.nearestDeadlinePagination,
  bets: (state: { bets: any }) => state.bets,
  betsPagination: (state: { betsPagination: any }) => state.betsPagination,
}
