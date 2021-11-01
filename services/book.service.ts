import BaseService from '~/services/base.service'

export class BookService extends BaseService {
  constructor(props = {}) {
    super('books', props)
  }

  async getBooksPageByNewest() {
    return await this.submit('get', `${this.endpoint}/newest`)
  }

  async getAllByNearestDeadline() {
    return await this.submit('get', `${this.endpoint}/deadline`)
  }

  async getBooksPageByBets() {
    return await this.submit('get', `${this.endpoint}/bets`)
  }
}
