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
            {{ detail.points + detail.freePoints }}
            {{ $t('label.profile.pt') }}
          </dd>
        </dl>
        <dl class="p-memberEdit__form__item">
          <dt class="p-memberEdit__form__title">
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
                    v-model="items.currency"
                    class="c-form-pulldown"
                    name="currency"
                  >
                    <option value="ETH">ETH</option>
                    <option value="BTC">BTC</option>
                    <option value="USDT">USDT</option>
                  </select>
                </div>
              </dd>
            </dl>
            <dl class="c-form__item">
              <dt class="c-form__title">{{ $t('label.profile.address') }}</dt>
              <dd class="c-form__body">
                <input
                  v-model="items.address"
                  class="c-form-input"
                  type="text"
                  :placeholder="$t('label.profile.address')"
                />
                <button
                  class="p-memberEdit__form__button"
                  type="button"
                  @click="addWallet"
                >
                  {{ $t('label.profile.add_wallet') }}
                </button>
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
              </article>
            </div>
          </div>
        </div>
        <div class="c-button__outer">
          <button class="c-mypage__submit c-button" type="submit">
            {{ $t('label.profile.update') }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script>
import { cloneDeep } from 'lodash'
import MBTextField from '~/components/MBTextField.vue'
export default {
  name: 'ProfileDetail',
  components: { MBTextField },
  data() {
    return {
      form: {
        icon: '',
        id: '',
      },
      password: '',
      email: '',
      itemWallets: [],
      items: [],
      show: true,
    }
  },
  async fetch({ store }) {
    await store.dispatch('profile/detail')
  },
  computed: {
    detail() {
      return cloneDeep(this.$store.getters['profile/detail'])
    },
  },
  mounted() {
    this.email = this.detail.email
    this.form.id = this.detail.id
  },
  methods: {
    async onFileChoose(event) {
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
        this.$store.dispatch('profile/updateIcon', {
          data: this.form,
        })
      }
    },
    onUpdate() {
      const form = cloneDeep(this.detail)
      if (this.password) {
        form.password = this.password
      }
      if (this.itemWallets) {
        form.wallets.push(...this.itemWallets)
      }
      if (this.email !== form.email || !this.email) {
        this.$store.dispatch('profile/changeEmail', {
          data: { email: this.email, id: this.$auth.user.id },
        })
      }
      form.email = this.email
      this.$store.dispatch('profile/update', { data: form })
      this.itemWallets = []
    },
    addWallet() {
      this.itemWallets.push({
        currency: this.items.currency,
        address: this.items.address,
      })
      this.items = []
    },
  },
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
