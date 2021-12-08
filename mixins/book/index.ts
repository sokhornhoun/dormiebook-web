export default {
  methods: {
    getState(status: string) {
      let stateClass = ''
      switch (status) {
        case 'Open':
          stateClass = 'p-event__status__outer -voting'
          break
        case 'Closed':
          stateClass = 'p-event__status__outer -votingends'
          break
        case 'Result':
          stateClass = 'p-event__status__outer -finish'
          break
        case 'Canceled':
          stateClass = 'p-event__status__outer -votingends'
          break
        default:
          stateClass = 'p-event__status__outer -voting'
      }
      return stateClass
    },
    getStatus(this: any, status: string) {
      let statusTranslate: any
      switch (status) {
        case 'Draft':
          statusTranslate = this.$i18n.t('label.book.state.draft')
          break
        case 'Open':
          statusTranslate = this.$i18n.t('label.book.state.open')
          break
        case 'Closed':
          statusTranslate = this.$i18n.t('label.book.state.closed')
          break
        case 'Result':
          statusTranslate = this.$i18n.t('label.book.state.result')
          break
        case 'Canceled':
          statusTranslate = this.$i18n.t('label.book.state.canceled')
          break
        default:
          statusTranslate = this.$i18n.t('label.book.state.draft')
      }
      return statusTranslate
    },
    getTextStatus(this: any, statusText: string) {
      let statusTranslate: any
      switch (statusText) {
        case 'Closed':
          statusTranslate = this.$i18n.t('label.book.textStatus.closed')
          break
        case 'Canceled':
          statusTranslate = this.$i18n.t('label.book.textStatus.canceled')
          break
      }
      return statusTranslate
    },
  },
}
