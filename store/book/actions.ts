import { BetService, BookService, ConfigurationService } from '~/services'
import { ALL, DETAIL } from '~/util/vuex/mutation-types'
import { notifyException, notifySuccess } from '~/util'
import { NEWEST, NEAREST_DEADLINE, BETS, BET_POINTS } from './mutation-types'

const bookService = new BookService()
const betService = new BetService()
const configuration = new ConfigurationService()

const all = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(bookService)
  }
  try {
    const { data } = await bookService.all()
    commit(ALL, data)
  } catch (e) {}
}
const newest = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(bookService)
  }
  try {
    const { data } = await bookService.getBooksPageByNewest()
    commit(NEWEST, data)
  } catch (e) {}
}
const nearestDeadline = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(bookService)
  }
  try {
    const { data } = await bookService.getAllByNearestDeadline()
    commit(NEAREST_DEADLINE, data)
  } catch (e) {}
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

const betPoint = async ({ commit }: any, payload: any) => {
  const { json } = payload
  try {
    const { message, data } = await betService.post(json)
    commit(BET_POINTS, data)
    notifySuccess({ text: message })
  } catch (e) {
    notifyException(e)
  }
}

const detail = async ({ commit }: any, id: string) => {
  try {
    const resp = await configuration.find('margin_rate')
    const { data } = await bookService.find(id)
    commit(DETAIL, { ...data, ...resp.data})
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
