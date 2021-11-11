import BaseService from '~/services/base.service'

export class ConfigurationService extends BaseService {
  constructor(props = {}) {
    super('app-config', props)
  }
}
