import BaseService from '~/services/base.service'

export class ProfileService extends BaseService {
  constructor(props = {}) {
    super('profile', props)
  }

  updateEmail(id: string, payload: Record<string, any>) {
    return this.submit('put', `${this.endpoint}/${id}/email`, payload)
  }

  confirmEmail(id: string, payload: Record<string, any>) {
    return this.submit('put', `${this.endpoint}/${id}/email/confirm`, payload)
  }

  updateIcon(id: string, payload: Record<string, any>) {
    return this.submit('put', `${this.endpoint}/${id}/update-icon`, payload)
  }
}
