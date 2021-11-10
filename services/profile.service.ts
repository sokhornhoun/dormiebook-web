import BaseService from '~/services/base.service'

export class ProfileService extends BaseService {
  constructor(props = {}) {
    super('profile', props)
  }
}
