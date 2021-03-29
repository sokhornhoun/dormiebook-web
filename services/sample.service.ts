import BaseService from './base.service'

class SampleService extends BaseService {
  constructor(props = {}) {
    super('sample', props)
  }

  test() {
    return this.submit('get', `${this.endpoint}/test`)
  }
}

export default SampleService
