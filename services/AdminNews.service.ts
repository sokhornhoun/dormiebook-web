import BaseService from '~/services/base.service'

export class AdminNewsService extends BaseService {
  constructor(props = {}) {
    super('admin/news', props)
  }
}
