<template>
  <section class="l-container--single">
    <form class="c-form signup_password" @submit.prevent="onSetPassword">
      <h1 class="c-heading--lv1 cap_menu">パスワード設定</h1>
      <MBTextField
        v-model="form.password"
        :label="$t('label.signup.password')"
        class="cap_menu"
        name="password"
        :type="showPassword ? 'password' : 'text'"
        :disabled="$waiting.is('setPassword.loading')"
        :error-messages="$errors.first('password')"
      />
      <div
        :class="$errors.first('password') ? 'icon-pw-error' : 'icon-pw'"
        @click="showPassword = !showPassword"
      >
        <b-icon
          v-if="showPassword"
          icon="eye-slash"
          aria-hidden="true"
        ></b-icon>
        <b-icon v-else icon="eye-fill" aria-hidden="true"></b-icon>
      </div>
      <div :class="$errors.first('password') ? 'form_password' : ''">
        <MBTextField
          v-model="form.passwordConfirm"
          :label="$t('label.signup.confirmPassword')"
          name="passwordConfirm"
          class="cap_menu"
          :type="show ? 'password' : 'text'"
          :disabled="$waiting.is('setPassword.loading')"
          :error-messages="$errors.first('passwordConfirm')"
        />
        <div
          :class="
            $errors.first('password')
              ? 'icon-pw-confirm-error'
              : 'icon-pw-confirm'
          "
          @click="show = !show"
        >
          <b-icon v-if="show" icon="eye-slash" aria-hidden="true"></b-icon>
          <b-icon v-else icon="eye-fill" aria-hidden="true"></b-icon>
        </div>
      </div>
      <div class="c-form__submit__outer">
        <b-button
          :disabled="$waiting.is('setPassword.loading')"
          class="c-form__submit c-button cap_menu"
          type="submit"
        >
          <template>
            <pulse-loader
              :loading="$waiting.is('setPassword.loading')"
              size="16px"
            ></pulse-loader>
          </template>
          登録
        </b-button>
      </div>
      <div class="c-form__suggest">
        アカウントをお持ちの方は
        <nuxt-link
          :to="localePath({ name: 'login' })"
          class="c-form__signup__link"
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
export default class SetPassword extends Vue {
  showPassword = true
  show = true
  form = {
    password: '',
    passwordConfirm: '',
    token: '',
  }

  async onSetPassword() {
    try {
      const query: any = this.$route.query
      this.form.token = query.token
      const response = await this.$store.dispatch('user/setPassword', {
        data: this.form,
      })
      if (response === true) {
        await this.$router.push(this.localePath({ name: 'login' }))
      }
    } catch (e) {
      notifyError(e)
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
