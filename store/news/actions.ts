import { NewsService } from '~/services'
import { ALL, DETAIL } from '~/util/vuex/mutation-types'
import { notifyException } from '~/util'

const newsService = new NewsService()

const all = async ({ commit }: any, param: any) => {
  const { fn } = param
  if (typeof fn === 'function') {
    fn(newsService)
  }
  try {
    const { data } = await newsService.all()
    commit(ALL, data)
    return data
  } catch (e) {}
}
const detail = async ({ commit }: any, id: string) => {
  try {
    newsService.removeParameters(['page', 'limit', 'postedAt'])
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
