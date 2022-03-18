<template>
  <section class="p-payment c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">出金</h1>
      <div class="p-payment__point">
        <dl class="p-payment__point__item">
          <dt class="p-payment__point__title">出金可能ポイント</dt>
          <dd class="p-payment__point__display -withdrawable">
            {{ detailUser.points | simpleFormatCurrency }} pt
          </dd>
        </dl>
        <dl class="p-payment__point__item">
          <dt class="p-payment__point__title">所持ポイント</dt>
          <dd class="p-payment__point__display">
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
                class="c-mypage__form__select__pulldown c-form-pulldown__outer"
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
                  v-model.number="exchange.amount"
                  class="c-form-input"
                  type="text"
                  placeholder="出金ポイント"
                  @keypress="isNumber($event)"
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
              <span class="p-payment__exchange">{{ totalLabel }}</span>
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
            class="c-mypage__submit c-button"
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
import { Component, mixins, Watch } from 'nuxt-property-decorator'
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

  @Watch('exchange.to', { immediate: true, deep: true })
  async onChangeRate(_val: number) {
    if (_val) {
      await this.getRateByCurrency(this.exchange.to)
    }
  }

  async mounted() {
    if (this.exchange.amount) {
      await this.onExchange()
    }
  }

  get configuration() {
    return this.$store.getters['configuration/configuration']
  }

  enableWithdraw() {
    const enableWithdrawal = this.configuration.filter(
      (config: any) => config.key === 'enable_withdrawal'
    )[0]
    return enableWithdrawal.value === '1'
  }

  async onChangeSelectCurrencies() {
    this.getWalletsByCurrency()
    if (this.exchange.amount) {
      await this.onExchange()
    }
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
