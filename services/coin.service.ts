import { BaseProxy } from 'vue-api-queries'

export class CoinService extends BaseProxy {
  constructor(props = {}) {
    super('coins', props)
  }

  async exchange(payload: Record<string, any>) {
    return await this.submit('post', `/exchange`, payload)
  }

  async deposit(payload: Record<string, any>) {
    return await this.submit('post', `/deposits`, payload)
  }

  async withdrawal(payload: Record<string, any>) {
    return await this.submit('post', `/withdraw`, payload)
  }

  async rate(payload: Record<string, any>) {
    return await this.submit('get', `/coin-payments/${payload}/rate`)
  }
}
