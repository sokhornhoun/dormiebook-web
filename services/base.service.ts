import { BaseProxy as HttpProxy } from 'laravel-vue-form-validator'
class BaseProxy extends HttpProxy {}

class BaseService extends BaseProxy {
  constructor(endpoint: string, parameters?: any | any[]) {
    super(endpoint, parameters)
  }
}
export default BaseService
