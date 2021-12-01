import { BaseProxy } from 'vue-api-queries'

export class UserService extends BaseProxy {
  constructor(props = {}) {
    super('users', props)
  }

  async getPointHistory() {
    return await this.submit('get', `/pointHistory`)
  }

  async passReset(data: any) {
    return await this.submit('post', `/password/reset`, data)
  }

  async passNew(data: any) {
    return await this.submit('post', `/password/new`, data)
  }

  async register(data: any) {
    return await this.submit('post', `signup/email`, data)
  }

  async setPassword(data: any) {
    return await this.submit('post', `/signup/pass`, data)
  }
}
