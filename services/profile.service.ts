import { BaseProxy } from 'vue-api-queries'

export class ProfileService extends BaseProxy {
  constructor(props = {}) {
    super('profile', props)
  }

  updateEmail(id: string, payload: Record<string, any>) {
    return this.submit('put', `/${id}/email`, payload)
  }

  confirmEmail(id: string, payload: Record<string, any>) {
    return this.submit('put', `/${id}/email/confirm`, payload)
  }

  updateIcon(id: string, payload: Record<string, any>) {
    return this.submit('put', `/${id}/update-icon`, payload)
  }
}
