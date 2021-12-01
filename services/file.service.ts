import { BaseProxy } from 'vue-api-queries'

export class FileService extends BaseProxy {
  constructor(props = {}) {
    super('upload', props)
  }
}
