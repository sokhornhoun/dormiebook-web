<template>
  <section class="p-payment c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading cap_menu">出金</h1>
      <div class="p-payment__point">
        <dl class="p-payment__point__item">
          <dt class="p-payment__point__title">出金可能ポイント</dt>
          <dd class="p-payment__point__display -withdrawable notranslate">
            {{ detailUser.points | simpleFormatCurrency }} pt
          </dd>
        </dl>
        <dl class="p-payment__point__item">
          <dt class="p-payment__point__title">所持ポイント</dt>
          <dd class="p-payment__point__display notranslate">
            {{
              (detailUser.points + detailUser.freePoints) | simpleFormatCurrency
            }}
            pt
          </dd>
        </dl>
      </div>
      <form class="c-mypage__form" @submit.prevent="onWithdrawal">
        <div class="c-mypage__form__inner">
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">出金通貨種別選択</dt>
            <dd class="c-mypage__form__select__body">
              <div
                class="c-mypage__form__select__pulldown c-form-pulldown__outer notranslate"
              >
                <select
                  v-model="exchange.to"
                  class="c-form-pulldown"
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
                v-if="$errors.first('withdrawCurrency')"
                class="c-form__title c-form__title-smg"
                style="color: red"
              >
                {{ $errors.first('withdrawCurrency') }}
              </div>
            </dd>
          </dl>
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">通貨レート</dt>
            <dd class="c-mypage__form__select__body">
              <span class="c-mypage__rate notranslate">{{ usdLabel }}</span>
            </dd>
          </dl>
        </div>
        <div class="c-mypage__form__inner">
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">換算金額</dt>
            <dd class="c-mypage__form__select__body">
              <div class="c-mypage__form__select__input">
                <input
                  id="amount"
                  v-model.number="exchange.amount"
                  class="c-form-input"
                  type="text"
                  placeholder="出金ポイント"
                  autocomplete="off"
                  @keypress="isNumber($event)"
                  @focus="checkAmount()"
                />
              </div>
              <div
                v-if="$errors.first('withdrawAmount')"
                class="c-form__title c-form__title-smg"
                style="color: red"
              >
                {{ $errors.first('withdrawAmount') }}
              </div>
            </dd>
          </dl>
          <dl class="c-mypage__form__select">
            <dt class="c-mypage__form__select__title">換金金額</dt>
            <dd class="c-mypage__form__select__body">
              <span class="p-payment__exchange notranslate">{{
                totalLabel
              }}</span>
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
                    {{ getWalletTruncate(wallet.address) }}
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
          <b-button
            class="c-mypage__submit c-button cap_menu"
            type="submit"
            :disabled="!enableWithdraw() || $waiting.is('withdraw.loading')"
          >
            <template>
              <pulse-loader
                :loading="$waiting.is('withdraw.loading')"
                size="16px"
                class="v-loading"
              ></pulse-loader>
            </template>
            出金
          </b-button>
        </div>
      </form>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, mixins } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'
import mixinExchange from '~/mixins/exchange'

@Component
export default class Withdrawal extends mixins(mixinExchange) {
  async fetch(ctx: Context) {
    await ctx.store.dispatch('profile/detail')
    await ctx.store.dispatch(
      'configuration/getConfiguration',
      'enable_LTCT_currency,enable_withdrawal,enable_deposit'
    )
  }

  async mounted() {
    await this.onExchange()
  }

  enableWithdraw() {
    const enableWithdrawal = this.configuration.filter(
      (config: any) => config.key === 'enable_withdrawal'
    )[0]
    return enableWithdrawal.value === '1'
  }

  async onChangeSelectCurrencies() {
    await this.getRateByCurrency(this.exchange.to)
    await this.onExchange()
    this.getWalletsByCurrency()
    this.getWalletTruncate(this.wallet)
  }

  async onWithdrawal() {
    await this.$store.dispatch('coins/withdrawal', {
      data: {
        withdrawAmount: this.exchange.amount,
        withdrawCurrency: this.exchange.to,
        withdrawFee: this.exchanged.withdrawFee,
        exchangedPoints: this.exchanged.total,
        wallet: this.wallet,
      },
    })
  }
}
</script>
