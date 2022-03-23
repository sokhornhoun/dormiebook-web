<template>
  <section class="l-container--single">
    <form class="c-form c-form-login" @submit.prevent="authenticate">
      <h1 class="c-heading--lv1">{{ $t('label.login.login') }}</h1>
      <MBTextField
        v-model="form.identifier"
        name="identifier"
        type="text"
        :disabled="$waiting.is('authentication.loading')"
        class="cap_menu"
        :label="$t('label.login.identifier')"
        :error-messages="$errors.first('identifier')"
      />
      <MBTextField
        v-model="form.password"
        name="password"
        :disabled="$waiting.is('authentication.loading')"
        class="cap_menu"
        :label="$t('label.login.password')"
        :error-messages="$errors.first('password')"
        :type="show ? 'password' : 'text'"
      />
      <div
        :class="
          $errors.first('password') ? 'icon-password-login' : 'icon-password'
        "
        @click="show = !show"
      >
        <b-icon v-if="show" icon="eye-slash" aria-hidden="true"></b-icon>
        <b-icon v-else icon="eye-fill" aria-hidden="true"></b-icon>
      </div>
      <div
        :class="
          $errors.first('password') ? 'c-form-forget-error' : 'c-form-forget'
        "
      >
        <nuxt-link
          class="c-form__suggest__link"
          :to="localePath({ name: 'reminder' })"
          >パスワード忘れ</nuxt-link
        >
      </div>
      <div class="c-form__item"><recaptcha /></div>
      <div class="c-form__submit__outer">
        <b-button
          :disabled="$waiting.is('authentication.loading')"
          class="c-form__submit c-button"
          type="submit"
        >
          <template>
            <pulse-loader
              :loading="$waiting.is('authentication.loading')"
              size="16px"
            ></pulse-loader>
          </template>
          {{ $t('label.login.login') }}
        </b-button>
      </div>
      <div class="c-form__suggest">
        アカウントをお持ちでない方は
        <nuxt-link
          class="c-form__signup__link"
          :to="localePath({ name: 'signup' })"
        >
          サインアップ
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
export default class Login extends Vue {
  show = true
  form = {
    identifier: '',
    password: '',
    token: '',
  }

  mounted() {
    this.$errors.flush()
  }

  async authenticate() {
    try {
      this.form.token = await this.$recaptcha.getResponse()
      const status = await this.$store.dispatch('authenticate/auth', {
        data: this.form,
      })
      await this.$recaptcha.reset()
      if (status === true) {
        await this.$router.push(this.localePath({ name: 'index' }))
      }
    } catch (e) {
      notifyError({ text: 'あなたはロボットではないことを確認してください' })
    }
  }
}
</script>
<style lang="scss">
.c-form__submit {
  margin-top: 15px;
}
.eo__dropdown__menu {
  top: -90% !important;
  left: 35% !important;
}
</style>
