export default () => ({
  all: [],
  pagination: {
    count: 0,
    total: 0,
    page: 1,
    pageCount: 0,
  },
  newest: [],
  newestPagination: {
    count: 0,
    total: 0,
    page: 1,
    pageCount: 0,
  },
  nearestDeadline: [],
  nearestDeadlinePagination: {
    count: 0,
    total: 0,
    page: 1,
    pageCount: 0,
  },
  bets: [],
  betsPagination: {
    count: 0,
    total: 0,
    page: 1,
    pageCount: 0,
  },
  detail: {
    totalBetAmount: 0,
    oddOfItemA: 0,
    oddOfItemB: 0,
    value: 0.2 // Margin Rate from configuration api
  }
})
