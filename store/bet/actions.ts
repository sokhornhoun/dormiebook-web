import { BetService } from '~/services'
import { notifyException, notifySuccess } from '~/util'

const betService = new BetService()

const betPoint = async ({ commit }: any, payload: any) => {
  const { data } = payload
  try {
    const { message } = await betService.post(data)
    notifySuccess({ text: message })
  } catch (e) {
    notifyException(e)
  }
}

export default {
  betPoint
}
