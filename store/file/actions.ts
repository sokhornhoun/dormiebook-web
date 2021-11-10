import { FileService } from '~/services'
import { notifyException } from '~/util'

const fileService = new FileService()

const upload = async ({ _commit }: any, payload: any) => {
  try {
    const { data } = payload
    const formData = new FormData()
    formData.append('file', data)
    const resp = await fileService.post(formData)
    return resp
  } catch (e) {
    notifyException(e)
  }
}

export default {
  upload,
}
