<template>
  <section class="p-deposit c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">入金</h1>
      <dl class="p-deposit__point">
        <dt class="p-deposit__point__title">所持ポイント</dt>
        <dd class="p-deposit__point__display">000,000,000 pt</dd>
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
                  v-model="change.from"
                  class="c-form-pulldown"
                  name="select_currency"
                  @change="onChangeSelectCurrencies"
                >
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                  <option value="USDT">USDT</option>
                </select>
              </div>
            </dd>
          </dl>
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">通貨レート</dt>
            <dd class="c-mypage__form__select__body">
              <span class="c-mypage__rate">${{ total }}</span>
            </dd>
          </dl>
        </div>
        <div class="p-deposit__select">
          <label class="p-deposit__select__point">
            <input
              v-model="change.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              value="1000"
            />
            <img src="http://placehold.jp/ccc/554x356.png" />
            1,000 pt
          </label>
          <label class="p-deposit__select__point">
            <input
              v-model="change.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              value="5000"
            />
            <img src="http://placehold.jp/bbb/bbb/554x356.png" />
            5,000 pt
          </label>
          <label class="p-deposit__select__point">
            <input
              v-model="change.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              value="10000"
            />
            <img src="http://placehold.jp/ccc/554x356.png" />
            10,000 pt
          </label>
          <label class="p-deposit__select__point">
            <input
              v-model="change.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              value="20000"
            />
            <img src="http://placehold.jp/ddd/ddd/554x356.png" />
            20,000 pt
          </label>
          <label class="p-deposit__select__point">
            <input
              v-model="change.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              value="50000"
            />
            <img src="http://placehold.jp/ccc/554x356.png" />
            50,000 pt
          </label>
          <label class="p-deposit__select__point">
            <input
              v-model="change.amount"
              class="p-deposit__select__point__radio"
              type="radio"
              name="point"
              value="100000"
            />
            <img src="http://placehold.jp/ddd/ddd/554x356.png" />
            100,000 pt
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
                <select class="c-form-pulldown" name="walletaddress">
                  <option value="1">ウォレットアドレス1</option>
                  <option value="2">ウォレットアドレス2</option>
                </select>
              </div>
            </dd>
          </dl>
        </div>
        <div class="c-button__outer">
          <button class="c-mypage__submit c-button" type="submit">購入</button>
        </div>
      </form>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'

@Component
export default class Deposit extends Vue {
  total = ''
  change = {
    from: 'BTC',
    amount: '',
    to: 'LTCT',
    type: 'deposit',
  }

  onDeposit() {
    console.log('deposit')
  }

  async onChangeSelectCurrencies() {
    const resp = await this.$store.dispatch('coins/exchange', {
      data: this.change,
    })
    this.total = resp.data.total
  }
}
</script>
