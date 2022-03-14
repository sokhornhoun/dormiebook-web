<template>
  <section class="p-payment c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">出金</h1>
      <div class="p-payment__point">
        <dl class="p-payment__point__item">
          <dt class="p-payment__point__title">出金可能ポイント</dt>
          <dd class="p-payment__point__display -withdrawable">
            000,000,000 pt
          </dd>
        </dl>
        <dl class="p-payment__point__item">
          <dt class="p-payment__point__title">所持ポイント</dt>
          <dd class="p-payment__point__display">
            {{ detailUser.points | simpleFormatCurrency }} pt
          </dd>
        </dl>
      </div>
      <form class="c-mypage__form" @submit.prevent="onWithdrawal">
        <div class="c-mypage__form__inner">
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">出金通貨種別選択</dt>
            <dd class="c-mypage__form__select__body">
              <div
                class="c-mypage__form__select__pulldown c-form-pulldown__outer"
              >
                <select
                  v-model="selectCurrency.to"
                  class="c-form-pulldown"
                  @change="onChangeSelectCurrencies"
                >
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                  <option value="LTCT">LTCT</option>
                </select>
              </div>
            </dd>
          </dl>
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">通貨レート</dt>
            <dd class="c-mypage__form__select__body">
              <span class="c-mypage__rate">{{ rateCurrency }}</span>
            </dd>
          </dl>
        </div>
        <div class="c-mypage__form__inner">
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">出金ポイント</dt>
            <dd class="c-mypage__form__select__body">
              <div class="c-mypage__form__select__input">
                <input
                  id="amount"
                  v-model.number="selectCurrency.amount"
                  class="c-form-input"
                  type="number"
                  placeholder="000,000,000"
                />
              </div>
            </dd>
          </dl>
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">換金金額</dt>
            <dd class="c-mypage__form__select__body">
              <span class="p-payment__exchange">{{ totalPoint }}</span>
            </dd>
          </dl>
        </div>
        <div class="c-mypage__form__inner">
          <div class="c-mypage__form__select">
            <div class="c-mypage__form__select__title">
              ウォレットアドレス選択
            </div>
            <div class="c-mypage__form__select__body">
              <div
                class="c-mypage__form__select__pulldown c-form-pulldown__outer"
              >
                <select v-model="wallet" class="c-form-pulldown">
                  <option
                    v-for="wallet in wallets"
                    :key="wallet.id"
                    :value="wallet.address"
                  >
                    {{ getTruncate(wallet.address) }}
                  </option>
                </select>
              </div>
              <div
                v-if="$errors.first('wallet')"
                class="c-form__title c-form__title-smg"
                style="color: red"
              >
                {{ $errors.first('wallet') }}
              </div>
            </div>
          </div>
        </div>
        <div class="c-button__outer">
          <button
            class="c-mypage__submit c-button"
            type="submit"
            :disabled="$waiting.is('withdraw.loading')"
          >
            <template>
              <pulse-loader
                :loading="$waiting.is('withdraw.loading')"
                size="16px"
                class="v-loading"
              ></pulse-loader>
            </template>
            出金
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, Watch } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'
import { cloneDeep } from 'lodash'

@Component
export default class Withdrawal extends Vue {
  rateCurrency = 0
  totalPoint = 0
  wallet = ''
  wallets = []
  selectCurrency = {
    from: 'USDT',
    amount: 0,
    to: 'LTCT',
    type: 'withdraw',
  }

  mounted() {
    this.getCurrencyRate(this.selectCurrency.to)
    this.getWalletsByCurrency()
  }

  @Watch('selectCurrency.amount', { immediate: true, deep: true })
  async onExChange(val: any) {
    if (this.selectCurrency.to && val) {
      const resp = await this.$store.dispatch('coins/exchange', {
        data: this.selectCurrency,
      })
      if (resp && resp.data) {
        this.totalPoint = resp.data.total
      }
    }
  }

  async fetch(ctx: Context) {
    await ctx.store.dispatch('profile/detail')
  }

  get detailUser() {
    return cloneDeep(this.$store.getters['profile/detail'])
  }

  async onChangeSelectCurrencies() {
    const resp = await this.$store.dispatch('coins/exchange', {
      data: this.selectCurrency,
    })
    if (resp && resp.data) {
      this.totalPoint = resp.data.total
    }
    this.getWalletsByCurrency()
  }

  getWalletsByCurrency() {
    this.wallets = this.detailUser.wallets.filter(
      (wallet: any) => wallet.currency === this.selectCurrency.to
    )
  }

  async getCurrencyRate(value: any) {
    const resp = await this.$store.dispatch('coins/rate', value)
    this.rateCurrency = resp.data.rateBtc
  }

  async onWithdrawal() {
    const resp = await this.$store.dispatch('coins/exchange', {
      data: this.selectCurrency,
    })
    if (resp && resp.data) {
      await this.$store.dispatch('coins/withdrawal', {
        data: {
          withdrawAmount: this.selectCurrency.amount,
          withdrawCurrency: this.selectCurrency.to,
          withdrawFee: resp.data.withdrawFee,
          exchangedPoints: resp.data.total,
          wallet: this.wallet,
        },
      })
    }
  }

  getTruncate(value: any) {
    const length = 25
    return value.length > length ? value.substring(0, length) + '...' : value
  }
}
</script>
