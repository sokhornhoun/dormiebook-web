import { NEWEST, NEAREST_DEADLINE, BETS, BET_POINTS } from './mutation-types'
import { BetService, BookService } from '~/services'
import { ALL, DETAIL } from '~/util/vuex/mutation-types'
import { notifyException, notifySuccess } from '~/util'

const bookService = new BookService()
const betService = new BetService()

const all = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(bookService)
  }
  try {
    const { data } = await bookService.all()
    commit(ALL, data)
  } catch (e) {
    notifyException(e)
  }
}
const newest = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(bookService)
  }
  try {
    const { data } = await bookService.getBooksPageByNewest()
    commit(NEWEST, data)
  } catch (e) {
    notifyException(e)
  }
}
const nearestDeadline = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(bookService)
  }
  try {
    const { data } = await bookService.getAllByNearestDeadline()
    commit(NEAREST_DEADLINE, data)
  } catch (e) {
    notifyException(e)
  }
}
const bets = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(bookService)
  }
  try {
    const { data } = await bookService.getBooksPageByBets()
    commit(BETS, data)
  } catch (e) {
    notifyException(e)
  }
}

const betPoint = async ({ commit, dispatch }: any, payload: any) => {
  const { waitType = 'loading', json } = payload
  try {
    await dispatch('waiting/start', `create.${waitType}`, {
      root: true,
    })
    const { message, data } = await betService.post(json)
    commit(BET_POINTS, data)
    notifySuccess({ text: message })
    return true
  } catch (e) {
    notifyException(e)
    return false
  } finally {
    await dispatch('waiting/end', `create.${waitType}`, {
      root: true,
    })
  }
}

const detail = async ({ commit }: any, id: string) => {
  try {
    bookService.removeParameters(['page', 'limit', 'now'])
    const { data } = await bookService.find(id)
    commit(DETAIL, data)
    return data
  } catch (e) {
    notifyException(e)
  }
}

export default {
  all,
  detail,
  newest,
  nearestDeadline,
  bets,
  betPoint,
}
