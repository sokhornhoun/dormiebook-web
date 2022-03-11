<template>
  <section class="p-deposit c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">入金</h1>
      <dl class="p-deposit__point">
        <dt class="p-deposit__point__title">所持ポイント</dt>
        <dd class="p-deposit__point__display">
          {{ walletAddress.freePoints + walletAddress.points }} pt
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
                  v-model="change.to"
                  class="c-form-pulldown"
                  name="select_currency"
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
              <span class="c-mypage__rate">{{ total }}</span>
            </dd>
          </dl>
        </div>
        <div class="p-deposit__select">
          <label
            v-for="amount in amounts"
            :key="amount.value"
            class="p-deposit__select__point"
          >
            <input
              v-model="change.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              :value="amount.value"
              @change="onChangeAmount"
            />
            <img :src="amount.img" :alt="amount.img" />
            {{ amount.text }}
            <div
              v-if="$errors.first('amount')"
              class="c-form__title c-form__title-smg"
              style="color: red"
            >
              {{ $errors.first('amount') }}
            </div>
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
                    v-for="wallet in walletAddress.wallets"
                    :key="wallet.id"
                  >
                    {{ getTruncate(wallet.address) }}
                  </option>
                </select>
                <div
                  v-if="$errors.first(['address', 'wallet.address'])"
                  class="c-form__title c-form__title-smg"
                  style="color: red"
                >
                  {{ $errors.first(['address', 'wallet.address']) }}
                </div>
              </div>
            </dd>
          </dl>
        </div>
        <div class="c-button__outer">
          <button class="c-mypage__submit c-button" type="submit">購入</button>
        </div>
      </form>
      <pages-deposit-deposti-form-info
        :show="purchaseStatus"
        :purchase="purchase"
      />
    </div>
  </section>
</template>

<script lang="ts">
import { Component, mixins } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'
import { cloneDeep } from 'lodash'
import ValidatorJs from '~/classable/validator-js'

@Component
export default class Deposit extends mixins(ValidatorJs) {
  purchaseStatus = false
  purchase = {}

  total = ''
  wallet = ''
  change = {
    from: 'USDT',
    amount: '',
    to: 'LTCT',
    type: 'deposit',
  }

  validator = {
    rules: {
      wallet: {
        currency: 'required',
        address: 'required',
      },
    },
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
  }

  get walletAddress() {
    return cloneDeep(this.$store.getters['profile/detail'])
  }

  async onDeposit() {
    const resp = await this.$store.dispatch('coins/exchange', {
      data: this.change,
    })
    if (resp && resp.data) {
      // if (this.checkValidate() !== null) return
      const json = await this.$store.dispatch('coins/deposit', {
        data: {
          paymentCurrency: this.change.to,
          purchasedPoints: resp.data.amount,
          paymentFee: resp.data.transactionFee,
          paymentAmount: resp.data.total,
          wallet: this.wallet,
        },
      })
      if (json && json.data) {
        this.purchase = json.data
        this.purchaseStatus = true
      }
    }
  }

  async onChangeAmount() {
    await this.onChangeSelectCurrencies()
  }

  async onChangeSelectCurrencies() {
    const resp = await this.$store.dispatch('coins/exchange', {
      data: this.change,
    })
    if (resp && resp.data) {
      this.total = resp.data.total
    }
  }

  getTruncate(value: any) {
    const length = 25
    return value.length > length ? value.substring(0, length) + '...' : value
  }
}
</script>
