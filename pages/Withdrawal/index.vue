<template>
  <main class="l-main">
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
            <dd class="p-payment__point__display">000,000,000 pt</dd>
          </dl>
        </div>
        <form class="c-mypage__form" action="">
          <div class="c-mypage__form__inner">
            <dl class="c-mypage__form__select">
              <dt class="c-mypage__form__select__title">出金通貨種別選択</dt>
              <dd class="c-mypage__form__select__body">
                <div
                  class="c-mypage__form__select__pulldown c-form-pulldown__outer"
                >
                  <select class="c-form-pulldown" name="select_currency">
                    <option></option>
                    <option value="1">BTC</option>
                    <option value="2">ETH</option>
                    <option value="3">USDT</option>
                  </select>
                </div>
              </dd>
            </dl>
            <dl class="c-mypage__form__select">
              <dt class="c-mypage__form__select__title">通貨レート</dt>
              <dd class="c-mypage__form__select__body">
                <span class="c-mypage__rate">$34,924.30</span>
              </dd>
            </dl>
          </div>
          <div class="c-mypage__form__inner">
            <dl class="c-mypage__form__select">
              <dt class="c-mypage__form__select__title">出金ポイント</dt>
              <dd class="c-mypage__form__select__body">
                <div class="c-mypage__form__select__input">
                  <input
                    class="c-form-input"
                    type="text"
                    placeholder="000,000,000"
                  />
                </div>
              </dd>
            </dl>
            <dl class="c-mypage__form__select">
              <dt class="c-mypage__form__select__title">換金金額</dt>
              <dd class="c-mypage__form__select__body">
                <span class="p-payment__exchange">$100,000,000</span>
              </dd>
            </dl>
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
                    <option></option>
                    <option value="1">ウォレットアドレス1</option>
                    <option value="2">ウォレットアドレス2</option>
                  </select>
                </div>
              </dd>
            </dl>
          </div>
          <div class="c-button__outer">
            <button class="c-mypage__submit c-button" type="submit">
              購入
            </button>
          </div>
        </form>
      </div>
    </section>
  </main>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'Withdrawal',
})
</script>
