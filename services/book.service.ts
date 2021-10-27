import BaseService from '~/services/base.service'

export class BookService extends BaseService {
  constructor(props = {}) {
    super('books', props)
  }
}
