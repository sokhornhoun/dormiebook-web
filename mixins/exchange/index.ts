import { Component, Vue, Watch } from 'nuxt-property-decorator'
import { cloneDeep } from 'lodash'

@Component
export default class extends Vue {
  rateCurrency = 0
  wallet = ''
  wallets = []
  exchange = {
    from: 'USDT',
    amount: '',
    to: 'LTCT',
    type: 'withdraw',
  }
  exchanged = {
    total: 0,
    withdrawFee: 0,
  }

  get detailUser() {
    return cloneDeep(this.$store.getters['profile/detail'])
  }

  async mounted() {
    await this.getRateByCurrency(this.exchange.to)
    await this.onExchange()
  }

  @Watch('exchange.amount', { immediate: true, deep: true })
  async onAmountChange(_val: number) {
    await this.onExchange()
  }

  async onExchange() {
    if (this.exchange.amount && parseInt(this.exchange.amount, 10) <= 0) {
      return
    }
    const resp = await this.$store.dispatch('coins/exchange', {
      data: this.exchange,
    })
    if (resp && resp.data) {
      this.exchanged.total = resp.data.total
      this.exchanged.withdrawFee = resp.data.withdrawFee
    }
    this.getWalletsByCurrency()
  }

  getWalletsByCurrency() {
    this.wallets = this.detailUser.wallets.filter(
      (wallet: any) => wallet.currency === this.exchange.to
    )
  }

  async getRateByCurrency(value: any) {
    const resp = await this.$store.dispatch('coins/rate', value)
    this.rateCurrency = resp.data.rateBtc
  }

  getWalletTruncate(value: any) {
    const length = 25
    return value.length > length ? value.substring(0, length) + '...' : value
  }
}
