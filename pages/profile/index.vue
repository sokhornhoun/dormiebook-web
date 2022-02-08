<template>
  <section class="p-memberEdit c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">{{ $t('label.profile.title') }}</h1>
      <form class="p-memberEdit__form" @submit.prevent="onUpdate">
        <div class="p-memberEdit__basic">
          <div class="p-memberEdit__basic__picture">
            <img
              v-if="!detail.icon"
              src="@/assets/images/common/picture-profile.png"
            />
            <img v-if="detail.icon" :src="detail.icon" />
            <label
              class="p-memberEdit__basic__picture__label"
              for="member_picture"
            >
              <input
                id="member_picture"
                class="p-memberEdit__basic__picture__input"
                type="file"
                aria-label="画像を選択する"
                @change="onFileChoose($event)"
              />
            </label>
          </div>
          <div class="p-memberEdit__basic__list">
            <MBTextField
              v-model="detail.username"
              type="text"
              name="username"
              :label="$t('label.profile.username')"
              placeholder="ユーザー名"
              :error-messages="$errors.first('username')"
            />
            <MBTextField
              v-model="email"
              type="text"
              name="mailaddress"
              :label="$t('label.profile.email')"
              placeholder="メールアドレス"
              :error-messages="$errors.first('email')"
            />
            <div class="p-memberEdit-profile p-memberEdit__basic-error">
              <MBTextField
                v-model="password"
                :label="$t('label.profile.password')"
                :disabled="$waiting.is('update.loading')"
                placeholder="************"
                :error-messages="$errors.first('password')"
                :type="show ? 'password' : 'text'"
              />
              <div
                :class="
                  $errors.first('password')
                    ? 'icon-pw-profile-error'
                    : 'icon-pw-profile'
                "
                @click="show = !show"
              >
                <b-icon
                  v-if="show"
                  icon="eye-slash"
                  aria-hidden="true"
                ></b-icon>
                <b-icon v-else icon="eye-fill" aria-hidden="true"></b-icon>
              </div>
            </div>
          </div>
        </div>
        <dl class="p-memberEdit__form__item">
          <dt class="p-memberEdit__form__title">
            {{ $t('label.profile.point') }}<br />
            <nuxt-link
              :to="localePath({ name: 'point_history' })"
              class="p-memberEdit__form__title__link"
              >{{ $t('label.profile.point_his') }}</nuxt-link
            ><br />
            <nuxt-link
              :to="localePath({ name: 'bet_history' })"
              class="p-memberEdit__form__title__link"
              >{{ $t('label.profile.bet_his') }}</nuxt-link
            >
          </dt>
          <dd class="p-memberEdit__form__body p-memberEdit__point">
            {{ (detail.points + detail.freePoints) | simpleFormatCurrency }}
            {{ $t('label.profile.pt') }}
          </dd>
        </dl>
        <dl class="p-memberEdit__form__item">
          <dt class="p-memberEdit__wallet__form__title">
            {{ $t('label.profile.wallet') }}
          </dt>
          <dd class="p-memberEdit__form__body">
            <dl class="p-memberEdit__form__input__outer c-form__item">
              <dt class="c-form__title">
                {{ $t('label.profile.currency') }}
              </dt>
              <dd class="c-form__body">
                <div class="c-form-pulldown__outer">
                  <select
                    v-model="wallet.currency"
                    class="c-form-pulldown"
                    name="currency"
                  >
                    <option value="ETH">ETH</option>
                    <option value="BTC">BTC</option>
                    <option value="USDT">USDT</option>
                  </select>
                </div>
              </dd>
              <dt
                v-if="$errors.first(['currency', 'wallet.currency'])"
                class="c-form__title c-form__title-smg"
                style="color: red"
              >
                {{ $errors.first(['currency', 'wallet.currency']) }}
              </dt>
            </dl>
            <dl class="c-form__item">
              <dt class="c-form__title">{{ $t('label.profile.address') }}</dt>
              <dd class="c-form__body">
                <input
                  v-model="wallet.address"
                  class="c-form-input"
                  type="text"
                  :placeholder="$t('label.profile.address')"
                  :disabled="$waiting.is('update.loading')"
                />
                <div
                  v-if="$errors.first(['address', 'wallet.address'])"
                  class="c-form__title c-form__title-smg"
                  style="color: red"
                >
                  {{ $errors.first(['address', 'wallet.address']) }}
                </div>
                <b-button
                  class="p-memberEdit__form__button"
                  type="button"
                  :disabled="$waiting.is('update.loading')"
                  @click="addWallet"
                >
                  {{ $t('label.profile.add_wallet') }}
                </b-button>
              </dd>
            </dl>
          </dd>
        </dl>
        <div class="p-memberEdit__form__item">
          <div class="p-memberEdit-wallet">
            <div v-for="(item, key) in itemWallets" :key="key">
              <div v-if="item" class="p-wallet__list">
                <article class="p-news__item c-topics__item">
                  <div class="p-wallet-currency">
                    {{ item.currency }}
                  </div>
                  <div class="p-wallet-address">
                    {{ item.address }}
                  </div>
                  <div class="p-wallet-edit">
                    <b-icon
                      icon="trash"
                      aria-hidden="true"
                      @click="onRemoveWallet(key)"
                    ></b-icon>
                  </div>
                </article>
              </div>
            </div>
            <div
              v-for="(wallet, index) in detail.wallets"
              :key="index"
              class="p-wallet__list"
            >
              <article class="p-news__item c-topics__item">
                <div class="p-wallet-currency">
                  {{ wallet.currency }}
                </div>
                <div class="p-wallet-address">
                  {{ wallet.address }}
                </div>
                <div class="p-wallet-edit">
                  <b-icon
                    icon="trash"
                    aria-hidden="true"
                    @click="onRemoveWalletDetail(index)"
                  ></b-icon>
                </div>
              </article>
            </div>
          </div>
        </div>
        <div class="c-button__outer">
          <b-button
            class="c-mypage__submit c-button"
            type="submit"
            :disabled="$waiting.is('create.loading')"
          >
            {{ $t('label.profile.update') }}
            <template>
              <pulse-loader
                :loading="$waiting.is('create.loading')"
                size="16px"
                style="margin-left: 15px"
              ></pulse-loader>
            </template>
          </b-button>
        </div>
      </form>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, mixins } from 'nuxt-property-decorator'
import { cloneDeep } from 'lodash'
import { Context } from '@nuxt/types'
import ValidatorJs from '~/classable/validator-js'
import { notifySuccess } from '~/util'

@Component
export default class ProfileDetail extends mixins(ValidatorJs) {
  form = {
    icon: '',
    id: '',
    wallets: [],
  }

  showDialog = false
  confirmOption1 = ''
  confirmOption2 = ''
  password = ''
  email = ''
  itemWallets = []
  show = true

  wallet = {
    currency: null,
    address: null,
  }

  validator = {
    rules: {
      wallet: {
        currency: 'required',
        address: 'required',
      },
    },
  }

  async fetch(ctx: Context) {
    await ctx.store.dispatch('profile/detail')
  }

  get detail() {
    return cloneDeep(this.$store.getters['profile/detail'])
  }

  mounted() {
    this.email = this.detail.email
    this.form.id = this.detail.id
    this.$errors.flush()
  }

  async onFileChoose(event: any) {
    const files = event.target.files
    const file = files[0]
    this.detail.icon = URL.createObjectURL(file)
    const resp = await this.$store.dispatch('file/upload', {
      data: file,
    })
    if (!resp) {
      return
    }
    if (resp && resp.data.url) {
      this.form.icon = resp.data.url
      this.form.id = this.detail.id
      await this.$store.dispatch('profile/updateIcon', {
        data: this.form,
      })
    }
  }

  onUpdate() {
    try {
      const form = cloneDeep(this.detail)
      form.password = null
      if (this.password) {
        form.password = this.password
      }
      if (this.itemWallets) {
        form.wallets.push(...this.itemWallets)
      }
      if (this.email !== form.email || !this.email) {
        const id = this.$auth.user ? this.$auth.user.id : null
        this.$store.dispatch('profile/changeEmail', {
          data: { email: this.email, id },
        })
      }
      form.email = this.email
      this.$store.dispatch('profile/update', { data: form })
      this.itemWallets = []
    } catch (e) {}
  }

  addWallet() {
    if (!this.checkValidate()) return
    this.itemWallets.push({
      // @ts-ignore
      currency: this.wallet.currency,
      // @ts-ignore
      address: this.wallet.address,
    })
    this.wallet.currency = null
    this.wallet.address = null
  }

  onRemoveWalletDetail(index: any) {
    this.confirmOption1 = ''
    this.$bvModal
      .msgBoxConfirm('このウォレットアドレスを削除しますが、よろしいですか。', {
        size: 'sm',
        buttonSize: 'sm',
        okVariant: 'danger',
        okTitle: 'はい',
        cancelTitle: 'いいえ',
        footerClass: 'p-2',
        hideHeaderClose: false,
        centered: true,
      })
      .then((value) => {
        this.confirmOption1 = value
        if (value === true) {
          this.removeWalletDetail(index)
        }
      })
      .catch()
  }

  onRemoveWallet(key: any) {
    this.confirmOption2 = ''
    this.$bvModal
      .msgBoxConfirm('このウォレットアドレスを削除しますが、よろしいですか。', {
        size: 'sm',
        buttonSize: 'sm',
        okVariant: 'danger',
        okTitle: 'はい',
        cancelTitle: 'いいえ',
        footerClass: 'p-2',
        hideHeaderClose: false,
        centered: true,
      })
      .then((value) => {
        this.confirmOption1 = value
        if (value === true) {
          this.removeWallet(key)
        }
      })
      .catch()
  }

  removeWallet(key: any) {
    this.itemWallets.length > 1
      ? this.itemWallets.splice(key, 1)
      : (this.itemWallets = [])
    notifySuccess({ text: '正常に削除しました。' })
  }

  removeWalletDetail(index: any) {
    const form = cloneDeep(this.detail)
    form.wallets.length > 1
      ? form.wallets.splice(index, 1)
      : (form.wallets = [])
    this.$store.commit('profile/DETAIL', form)
    notifySuccess({ text: '正常に削除しました。' })
  }
}
</script>
<style>
.p-memberEdit-wallet {
  width: 100%;
}
.p-wallet-currency {
  width: 20%;
  float: left;
}
</style>
