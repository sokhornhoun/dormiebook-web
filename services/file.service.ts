import BaseService from '~/services/base.service'

export class FileService extends BaseService {
  constructor(props = {}) {
    super('upload', props)
  }
}
