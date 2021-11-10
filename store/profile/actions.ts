import { ProfileService } from '~/services'
import { DETAIL } from '~/util/vuex/mutation-types'

const profileService = new ProfileService()

const detail = async ({ commit }: any) => {
  try {
    const { data } = await profileService.all()
    commit(DETAIL, data)
    return data
  } catch (e) {}
}

export default {
  detail,
}
