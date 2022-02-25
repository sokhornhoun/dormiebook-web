import configs from '../../config'
import mutations from './mutations'

const { product } = configs

// state initial values
const state = () => ({
  product,
})

export default {
  namespaced: true,
  state,
  mutations,
}
