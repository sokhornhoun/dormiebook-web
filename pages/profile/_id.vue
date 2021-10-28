<template>
  <main class="l-main">
    <section class="p-memberEdit c-mypage l-container--middle">
      <div class="c-mypage__inner">
        <h1 class="c-mypage__heading">{{ $t('label.profile.title') }}</h1>
        <form class="p-memberEdit__form" action="">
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
                />
              </label>
            </div>
            <div class="p-memberEdit__basic__list">
              <dl class="c-form__item">
                <dt class="c-form__title">
                  {{ $t('label.profile.username') }}
                </dt>
                <dd class="c-form__body">
                  <input
                    class="c-form-input"
                    type="text"
                    name="username"
                    :placeholder="detail.username"
                  />
                </dd>
              </dl>
              <dl class="c-form__item">
                <dt class="c-form__title">{{ $t('label.profile.email') }}</dt>
                <dd class="c-form__body">
                  <input
                    class="c-form-input"
                    type="text"
                    name="mailaddress"
                    :placeholder="detail.email"
                  />
                </dd>
              </dl>
              <dl class="c-form__item">
                <dt class="c-form__title">
                  {{ $t('label.profile.password') }}
                </dt>
                <dd class="c-form__body">
                  <input
                    class="c-form-input"
                    type="password"
                    name="password"
                    :placeholder="$t('label.profile.password')"
                  />
                </dd>
              </dl>
            </div>
          </div>
          <dl class="p-memberEdit__form__item">
            <dt class="p-memberEdit__form__title">
              {{ $t('label.profile.point') }}<br />
              <a
                class="p-memberEdit__form__title__link"
                href="../point_history/"
                >{{ $t('label.profile.point_his') }}</a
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
                    <select class="c-form-pulldown" name="currency">
                      <option></option>
                      <option value="1">ETH</option>
                      <option value="2">BTC</option>
                      <option value="3">USDT</option>
                    </select>
                  </div>
                </dd>
              </dl>
              <dl class="c-form__item">
                <dt class="c-form__title">{{ $t('label.profile.address') }}</dt>
                <dd class="c-form__body">
                  <input
                    class="c-form-input"
                    type="text"
                    name="walletaddress"
                    :placeholder="$t('label.profile.address')"
                  />
                  <button class="p-memberEdit__form__button" type="button">
                    {{ $t('label.profile.add_wallet') }}
                  </button>
                </dd>
              </dl>
            </dd>
          </dl>
          <div class="c-button__outer">
            <button class="c-mypage__submit c-button" type="submit">
              {{ $t('label.profile.update') }}
            </button>
          </div>
        </form>
      </div>
    </section>
  </main>
</template>

<script lang="ts">
import Vue from 'vue'
import { Context } from '@nuxt/types'
export default Vue.extend({
  name: 'ProfileDetail',
  fetch(ctx: Context): Promise<void> | void {
    const { id } = ctx.params
    ctx.store.dispatch('user/detail', id)
  },
  computed: {
    detail() {
      return this.$store.getters['user/detail']
    },
  },
})
</script>
