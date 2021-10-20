import BaseService from '~/services/base.service'

export class UserService extends BaseService {
  constructor(props = {}) {
    super('users', props)
  }

  async passReset(data: any) {
    return await this.submit('post', `${this.endpoint}/password/reset`, data )
  }

  async passNew(data: any) {
    return await this.submit('post', `${this.endpoint}/password/new`, data)
  }
}
