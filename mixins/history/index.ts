import { Component, Vue } from 'nuxt-property-decorator'

@Component
export default class extends Vue {
  getTransactionState(state: string) {
    let transactionTranslate: any
    switch (state) {
      case 'Deposit':
        transactionTranslate = this.$i18n.t('label.history.transaction.deposit')
        break
      case 'Withdrawal':
        transactionTranslate = this.$i18n.t(
          'label.history.transaction.withdrawal'
        )
        break
      case 'Bet':
        transactionTranslate = this.$i18n.t('label.history.transaction.bet')
        break
      case 'Win Reward':
        transactionTranslate = this.$i18n.t(
          'label.history.transaction.win_reward'
        )
        break
      case 'Bonus':
        transactionTranslate = this.$i18n.t('label.history.transaction.bonus')
        break
      case 'Refund':
        transactionTranslate = this.$i18n.t('label.history.transaction.refund')
        break
    }
    return transactionTranslate
  }

  getTransactionStatus(status: string) {
    let transactionStateTranslate: any
    switch (status) {
      case 'Successfully':
        transactionStateTranslate = this.$i18n.t(
          'label.history.status.successfully'
        )
        break
      case 'Failure':
        transactionStateTranslate = this.$i18n.t('label.history.status.failure')
        break
      case 'Processing':
        transactionStateTranslate = this.$i18n.t(
          'label.history.status.processing'
        )
        break
    }
    return transactionStateTranslate
  }
}
