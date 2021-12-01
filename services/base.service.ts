import { BaseService as HttpProxy } from 'vue-api-queries'
class BaseProxy extends HttpProxy {}

class BaseService extends BaseProxy {
  constructor(endpoint: string, parameters?: any | any[]) {
    super(endpoint, parameters)
  }
}
export default BaseService
