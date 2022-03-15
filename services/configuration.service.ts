import { BaseProxy } from 'vue-api-queries'

export class ConfigurationService extends BaseProxy {
  constructor(props = {}) {
    super('app-config', props)
  }

  async getKeyConfig(key: Record<string, any>) {
    return await this.submit('get', `/${key}`)
  }
}
