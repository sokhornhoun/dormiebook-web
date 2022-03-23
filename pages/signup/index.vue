<template>
  <section class="l-container--single">
    <form ref="form" class="c-form" @submit.prevent="register">
      <h1 class="c-heading--lv1 cap_menu">{{ $t('label.signup.title') }}</h1>
      <MBTextField
        v-model="form.username"
        :label="$t('label.signup.username')"
        class="cap_menu"
        name="username"
        :disabled="$waiting.is('create.loading')"
        :error-messages="$errors.first('username')"
      />
      <MBTextField
        v-model="form.email"
        :label="$t('label.signup.email')"
        class="cap_menu"
        name="email"
        :disabled="$waiting.is('create.loading')"
        :error-messages="$errors.first('email')"
      />
      <div class="c-form__item"><recaptcha /></div>
      <div class="c-form__submit__outer">
        <b-button
          :disabled="$waiting.is('create.loading')"
          class="c-form__submit c-button cap_menu"
          type="submit"
        >
          <template>
            <pulse-loader
              :loading="$waiting.is('create.loading')"
              size="16px"
            ></pulse-loader>
          </template>
          サインアップ
        </b-button>
      </div>
      <div class="c-form__suggest">
        アカウントをお持ちの方は
        <nuxt-link
          :to="localePath({ name: 'login' })"
          class="c-form__signup__link cap_menu"
        >
          ログイン
        </nuxt-link>
      </div>
      <div class="translate__box l-login__button__lang l-login-lang">
        <common-google-translate style="color: #ff3636" />
      </div>
    </form>
    <div class="c-form__return">
      <nuxt-link
        :to="localePath({ name: 'index' })"
        class="c-form__return__link"
      >
        {{ $t('common.backTop') }}
      </nuxt-link>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'
import { notifyError } from '~/util'

@Component({
  layout: 'empty',
})
export default class Signup extends Vue {
  form = {
    username: '',
    email: '',
    token: '',
  }

  async register() {
    try {
      this.form.token = await this.$recaptcha.getResponse()
      const response = await this.$store.dispatch('user/create', {
        data: this.form,
      })
      if (response) {
        this.form.username = ''
        this.form.email = ''
      }
      await this.$recaptcha.reset()
    } catch (e) {
      notifyError({ text: 'あなたはロボットではないことを確認してください' })
    }
  }
}
</script>
<style lang="scss">
.eo__dropdown__menu {
  top: -90% !important;
  left: 35% !important;
}
</style>
