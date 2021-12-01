import { BaseProxy } from 'vue-api-queries'

export class ConfigurationService extends BaseProxy {
  constructor(props = {}) {
    super('app-config', props)
  }
}
