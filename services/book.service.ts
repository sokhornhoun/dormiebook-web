import { BaseProxy } from 'vue-api-queries'

export class BookService extends BaseProxy {
  constructor(props = {}) {
    super('books', props)
  }

  async getBooksPageByNewest() {
    return await this.submit('get', `/newest`)
  }

  async getAllByNearestDeadline() {
    return await this.submit('get', `/deadline`)
  }

  async getBooksPageByBets() {
    return await this.submit('get', `/bets`)
  }
}
