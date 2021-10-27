import { BookService } from '~/services'
import { ALL, DETAIL } from '~/util/vuex/mutation-types'
import { notifyException } from '~/util'

const bookService = new BookService()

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
const detail = async ({ commit }: any, id: string) => {
  try {
    const { data } = await bookService.find(id)
    commit(DETAIL, data)
  } catch (e) {
    notifyException(e)
  }
}

export default {
  all,
  detail,
}
