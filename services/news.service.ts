import BaseService from '~/services/base.service'

export class NewsService extends BaseService {
  constructor(props = {}) {
    super('news', props)
  }
}
