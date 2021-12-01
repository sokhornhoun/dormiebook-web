import { BaseProxy } from 'vue-api-queries'

export class BetService extends BaseProxy {
  constructor(props = {}) {
    super('bet', props)
  }

  async getBetHistory() {
    return await this.submit('get', `/histories`)
  }
}
