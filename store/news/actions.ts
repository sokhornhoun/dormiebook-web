import { AdminNewsService } from '~/services'
import { ALL, DETAIL } from '~/util/vuex/mutation-types'
import { notifyException } from '~/util'

const newsService = new AdminNewsService()

const all = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(newsService)
  }
  try {
    const resp = await newsService.all()
    commit(ALL, { items: resp.data.items, pagination: resp.data.pagination })
  } catch (e) {}
}
const detail = async ({ commit }: any, id: number) => {
  try {
    const { data } = await newsService.find(id)
    commit(DETAIL, data)
  } catch (e) {
    notifyException(e)
  }
}

export default {
  all,
  detail,
}
