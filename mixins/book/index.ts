import currency from 'currency.js'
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
    getTextResult(this: any, book: any) {
      if (this.$auth.loggedIn && book.isRewarded) {
        const user = this.$auth.user
        const participants: any[] = book.participants
        const usersBet = participants.filter((p) => p.userId === user.id)
        if (usersBet && usersBet.length > 0) {
          const userBet = usersBet[0]
          if (userBet.betItem === book.winner) {
            const usersWin: any[] = book.bookWinners
            const userWin = usersWin.filter((u) => u.userId === user.id)
            const winner = userWin && userWin.length > 0 ? userWin[0] : null
            return this.$i18n.t('label.book.status.win', {
              item_name_of_winner: this.getNameWinner(book),
              won_point: new currency(winner.point, { precision: 3 }).value,
            })
          }
        }
      }
      let statusTranslate: any
      switch (book.status) {
        case 'Closed':
          statusTranslate = this.$i18n.t('label.book.status.closed')
          break
        case 'Canceled':
          statusTranslate = this.$i18n.t('label.book.status.canceled')
          break
        case 'Result':
          statusTranslate = this.$i18n.t('label.book.status.result', {
            item_name_of_winner: this.getNameWinner(book),
          })
          break
      }
      return statusTranslate
    },

    getNameWinner(book: any) {
      if (book.winner === 'A') {
        return book.itemAName
      } else if (book.winner === 'B') {
        return book.itemBName
      }
      return 'None'
    },
  },
}
