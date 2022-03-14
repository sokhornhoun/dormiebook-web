import { KEY_CONFIGURATION } from './mutation-types'

export default {
  [KEY_CONFIGURATION](state: any, payload: any) {
    state.getConfiguration = payload
    console.log(payload, 'items')
  },
}
