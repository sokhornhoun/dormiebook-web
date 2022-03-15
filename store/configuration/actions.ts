import { KEY_CONFIGURATION } from './mutation-types'
import { ConfigurationService } from '~/services'
import { notifyException } from '~/util'

const configurationService = new ConfigurationService()

const getConfiguration = async ({ commit }: any, key: any) => {
  try {
    const { data } = await configurationService.getKeyConfig(key)
    commit(KEY_CONFIGURATION, data)
    return data
  } catch (e) {
    notifyException(e)
  }
}

export default {
  getConfiguration,
}
