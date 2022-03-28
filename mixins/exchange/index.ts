import { Component, Vue, Watch } from 'nuxt-property-decorator'
import { cloneDeep, isEmpty } from 'lodash'

@Component
export default class extends Vue {
  rateCurrency = ''
  wallet = ''
  wallets = []
  usdLabel = ''
  totalLabel = ''
  exchange = {
    from: 'USDT',
    amount: '',
    to: '',
    type: 'withdraw',
  }

  exchanged = {
    amount: 0,
    pointValue: 0,
    withdrawFee: 0,
    transactionFee: 0,
    total: 0,
    currencyUSD: '0',
  }

  get detailUser() {
    return cloneDeep(this.$store.getters['profile/detail'])
  }

  get configuration() {
    return this.$store.getters['configuration/configuration']
  }

  @Watch('exchange.amount', { immediate: true, deep: true })
  onAmountChanged(val: number) {
    if (!isEmpty(val) || this.exchange.amount === '') {
      this.totalLabel = ''
      this.usdLabel = ''
      return
    }
    this.onExchange()
  }

  checkAmount() {
    if (this.exchange.amount === '') {
      this.totalLabel = ''
      this.usdLabel = ''
      return
    }
  }

  async onExchange() {
    if (
      !isEmpty(this.exchange.amount) ||
      isNaN(parseInt(this.exchange.amount, 10)) ||
      parseInt(this.exchange.amount, 10) === 0
    ) {
      this.totalLabel = ''
      this.usdLabel = ''
      return
    }
    const resp = await this.$store.dispatch('coins/exchange', {
      data: this.exchange,
    })
    if (resp && resp.data) {
      this.exchanged = resp.data
      this.totalLabel = String(this.exchanged.total)
      this.usdLabel = this.exchanged.currencyUSD
    }
  }

  getWalletsByCurrency() {
    this.wallets = this.detailUser.wallets.filter(
      (wallet: any) => wallet.currency === this.exchange.to
    )
  }

  async getRateByCurrency(value: any) {
    const resp = await this.$store.dispatch('coins/rate', value)
    this.rateCurrency = String(resp.data.rateBtc)
  }

  getWalletTruncate(value: any) {
    const length = 25
    if (window.innerWidth >= 550 && window.innerWidth < 1200) {
      return value
    }
    return value.length > length ? value.substring(0, length) + '...' : value
  }

  isNumber(evt: any) {
    evt = evt || window.event
    const charCode = evt.which ? evt.which : evt.keyCode
    if (
      charCode > 31 &&
      (charCode < 48 || charCode > 57)
      // && charCode !== 46
    ) {
      evt.preventDefault()
    } else {
      return true
    }
  }

  getCurrencies() {
    const enableLTCT = this.configuration.filter(
      (config: any) => config.key === 'enable_LTCT_currency'
    )[0]
    return enableLTCT.value === '1'
      ? [
          { value: 'LTCT', text: 'LTCT' },
          { value: 'ETH', text: 'ETH' },
          { value: 'BTC', text: 'BTC' },
          { value: 'USDT', text: 'USDT' },
        ]
      : [
          { value: 'ETH', text: 'ETH' },
          { value: 'BTC', text: 'BTC' },
          { value: 'USDT', text: 'USDT' },
        ]
  }
}
