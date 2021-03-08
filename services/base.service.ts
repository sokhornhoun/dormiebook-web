import { BaseProxy, Validator } from 'vue-api-queries'
import type { AxiosError, AxiosResponse, Method } from 'axios'
import { objectToFormData } from 'vue-api-queries/dist/util/formData'
const validator = Validator
const UNPROCESSABLE_ENTITY = 422
class BaseService extends BaseProxy {
  constructor(endpoint: string, parameters?: any | any[]) {
    super(`admin/${endpoint}`, parameters)
  }

  submit(requestType: Method, url: string, form?: any): Promise<any> {
    this.__validateRequestType(requestType)
    this.beforeSubmit()
    return new Promise((resolve, reject) => {
      const data = this.__hasFiles(form) ? objectToFormData(form) : form
      // @ts-ignore
      this.$http[requestType](this.__getParameterString(url), data)
        .then((response: AxiosResponse) => {
          this.onSuccess()
          const { data } = response
          resolve(data)
        })
        .catch((error: AxiosError) => {
          this.errors.processing = false
          validator.processing = false
          const { response } = error
          if (response) {
            const { data, status } = response
            if (status === UNPROCESSABLE_ENTITY) {
              const errors = {}
              Object.assign(errors, data.message)
              this.onFail(errors)
              validator.fill(errors)
            }
            reject(error)
          } else {
            reject(error)
          }
        })
    })
  }
}
export default BaseService
