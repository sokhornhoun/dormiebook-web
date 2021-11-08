import BaseService from '~/services/base.service'

export class BetService extends BaseService {
  constructor(props = {}) {
    super('bet', props)
  }

  async getBetHistory() {
    return await this.submit('get', `${this.endpoint}/betHistory`)
  }
}
