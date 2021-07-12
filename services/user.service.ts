import BaseService from '~/services/base.service'

export class UserService extends BaseService {
  constructor(props = {}) {
    super('users', props)
  }
}
