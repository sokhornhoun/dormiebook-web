<template>
  <section class="l-container--single">
    <form class="c-form reset_password" @submit.prevent="actionSave">
      <h1 class="c-heading--lv1 cap_menu">
        {{ $t('label.password_reset.title') }}
      </h1>
      <MBTextField
        v-model="form.password"
        :label="$t('label.password_reset.password')"
        name="password"
        class="cap_menu"
        :type="showPassword ? 'password' : 'text'"
        :disabled="$waiting.is('passwordNew.loading')"
        :error-messages="$errors.first('password')"
      />
      <div
        :class="$errors.first('password') ? 'icon-p-reset' : 'icon-pw-reset'"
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
          :label="$t('label.password_reset.confirmPassword')"
          :type="show ? 'password' : 'text'"
          class="cap_menu"
          name="passwordConfirm"
          :disabled="$waiting.is('passwordNew.loading')"
          :error-messages="$errors.first('passwordConfirm')"
        />
        <div
          :class="
            $errors.first('password') ? 'icon-confirm-error' : 'icon-confirm'
          "
          @click="show = !show"
        >
          <b-icon v-if="show" icon="eye-slash" aria-hidden="true"></b-icon>
          <b-icon v-else icon="eye-fill" aria-hidden="true"></b-icon>
        </div>
      </div>
      <div class="c-form__submit__outer">
        <b-button
          :disabled="$waiting.is('passwordNew.loading')"
          class="c-form__submit c-button cap_menu"
          type="submit"
        >
          <template>
            <pulse-loader
              :loading="$waiting.is('passwordNew.loading')"
              size="16px"
            ></pulse-loader>
          </template>
          {{ $t('common.reset') }}
        </b-button>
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

@Component({
  layout: 'empty',
})
export default class PasswordReset extends Vue {
  showPassword = true
  show = true
  form = {
    token: '',
    password: '',
    passwordConfirm: '',
  }

  async actionSave() {
    const query: any = this.$route.query
    this.form.token = query.token
    const response = await this.$store.dispatch('user/passwordNew', {
      data: this.form,
    })
    if (response) {
      await this.$router.push(this.localePath({ name: 'login' }))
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
