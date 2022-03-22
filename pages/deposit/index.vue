<template>
  <section class="p-deposit c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading cap_menu">入金</h1>
      <dl class="p-deposit__point">
        <dt class="p-deposit__point__title">所持ポイント</dt>
        <dd class="p-deposit__point__display notranslate">
          {{
            (detailUser.freePoints + detailUser.points) | simpleFormatCurrency
          }}
          pt
        </dd>
      </dl>
      <form class="c-mypage__form" @submit.prevent="onDeposit">
        <div class="c-mypage__form__inner">
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">購入通貨種別選択</dt>
            <dd class="c-mypage__form__select__body">
              <div
                class="c-mypage__form__select__pulldown c-form-pulldown__outer"
              >
                <select
                  v-model="exchange.to"
                  class="c-form-pulldown notranslate"
                  name="select_currency"
                  @change="onChangeSelectCurrencies"
                >
                  <option
                    v-for="currency in getCurrencies()"
                    :key="currency.value"
                    :value="currency.value"
                  >
                    {{ currency.text }}
                  </option>
                </select>
              </div>
              <div
                v-if="$errors.first('paymentCurrency')"
                class="c-form__title c-form__title-smg"
                style="color: red"
              >
                {{ $errors.first('paymentCurrency') }}
              </div>
            </dd>
          </dl>
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">換算金額</dt>
            <dd class="c-mypage__form__select__body">
              <span class="c-mypage__rate notranslate">{{ usdLabel }}</span>
            </dd>
          </dl>
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">通貨レート</dt>
            <dd class="c-mypage__form__select__body">
              <span class="c-mypage__rate notranslate">{{ totalLabel }}</span>
            </dd>
          </dl>
        </div>
        <div class="p-deposit__select notranslate">
          <label
            v-for="amount in amounts"
            :key="amount.value"
            class="p-deposit__select__point"
          >
            <input
              v-model.number="exchange.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              :value="amount.value"
            />
            <img :src="amount.img" :alt="amount.img" />
            {{ amount.text }}
          </label>
        </div>
        <div class="c-mypage__form__inner">
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">
              ウォレットアドレス選択
            </dt>
            <dd class="c-mypage__form__select__body">
              <div
                class="c-mypage__form__select__pulldown c-form-pulldown__outer"
              >
                <select v-model="wallet" class="c-form-pulldown">
                  <option
                    v-for="wallet in wallets"
                    :key="wallet.id"
                    :value="wallet.address"
                  >
                    {{ getWalletTruncate(wallet.address) }}
                  </option>
                </select>
              </div>
              <div
                v-if="getWalletMessage('address')"
                class="c-form__title c-form__title-smg"
                style="color: red"
              >
                {{ getWalletMessage('address') }}
              </div>
            </dd>
          </dl>
        </div>
        <div class="c-button__outer">
          <b-button
            class="c-mypage__submit c-button cap_menu"
            type="submit"
            :disabled="!enableDeposit() || $waiting.is('deposit.loading')"
          >
            <template>
              <pulse-loader
                :loading="$waiting.is('deposit.loading')"
                size="16px"
                class="v-loading"
              ></pulse-loader>
            </template>
            購入
          </b-button>
        </div>
      </form>
      <pages-deposit-deposti-form-info
        v-model="purchaseStatus"
        :purchase="purchase"
      />
    </div>
  </section>
</template>

<script lang="ts">
import { Component, mixins } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'
import mixinExchange from '~/mixins/exchange'

@Component
export default class Deposit extends mixins(mixinExchange) {
  purchaseStatus = false
  purchase = {}

  exchange = {
    from: 'USDT',
    amount: '0',
    to: '',
    type: 'deposit',
  }

  amounts = [
    {
      value: 1000,
      text: '1,000 pt',
      img: 'http://placehold.jp/ddd/ddd/554x356.png',
    },
    {
      value: 5000,
      text: '5,000 pt',
      img: 'http://placehold.jp/ddd/ddd/554x356.png',
    },
    {
      value: 10000,
      text: '10,000 pt',
      img: 'http://placehold.jp/ddd/ddd/554x356.png',
    },
    {
      value: 20000,
      text: '20,000 pt',
      img: 'http://placehold.jp/ddd/ddd/554x356.png',
    },
    {
      value: 50000,
      text: '50,000 pt',
      img: 'http://placehold.jp/ddd/ddd/554x356.png',
    },
    {
      value: 100000,
      text: '100,000 pt',
      img: 'http://placehold.jp/ddd/ddd/554x356.png',
    },
  ]

  async fetch(ctx: Context) {
    await ctx.store.dispatch('profile/detail')
    await ctx.store.dispatch(
      'configuration/getConfiguration',
      'enable_LTCT_currency,enable_withdrawal,enable_deposit'
    )
  }

  enableDeposit() {
    const enableDeposit = this.configuration.filter(
      (config: any) => config.key === 'enable_deposit'
    )[0]
    return enableDeposit.value === '1'
  }

  get errors(): any {
    return this.$errors.all()
  }

  mounted() {
    this.exchange.amount = String(this.amounts[0].value)
    this.exchange.to = this.getCurrencies()[0].value
    this.getWalletsByCurrency()
    this.getWalletTruncate(this.wallet)
  }

  async onDeposit() {
    const json = await this.$store.dispatch('coins/deposit', {
      data: {
        paymentCurrency: this.exchange.to,
        purchasedPoints: this.exchanged.amount,
        paymentFee: this.exchanged.transactionFee,
        paymentAmount: this.exchanged.total,
        wallet: this.wallet,
      },
    })
    if (json && json.data) {
      this.purchase = json.data
      this.purchaseStatus = true
    }
  }

  async onChangeSelectCurrencies() {
    await this.onExchange()
    this.getWalletsByCurrency()
  }

  getWalletMessage(key: string) {
    if (!this.errors.wallet) {
      return null
    }
    if (!this.errors.wallet.length) {
      return null
    }
    if (!this.errors.wallet[0]) {
      return null
    }
    if (!this.errors.wallet[0][key]) {
      return null
    }
    return this.errors.wallet[0][key]
  }
}
</script>
