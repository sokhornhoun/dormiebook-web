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
    getStatus(status: string) {
      let statusJapan = ''
      switch (status) {
        case 'Open':
          statusJapan = '投票受付中'
          break
        case 'Closed':
          statusJapan = '投票締め切り'
          break
        case 'Result':
          statusJapan = '結果発表'
          break
        case 'Canceled':
          statusJapan = '投票中止'
          break
        default:
          statusJapan = '投票受付中'
      }
      return statusJapan
    }
  }
}
