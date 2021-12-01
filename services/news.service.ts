import { BaseProxy } from 'vue-api-queries'

export class NewsService extends BaseProxy {
  constructor(props = {}) {
    super('news', props)
  }
}
