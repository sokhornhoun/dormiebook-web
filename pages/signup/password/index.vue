<template>
  <section class="l-container--single">
    <form class="c-form" @submit.prevent="onSetPassword">
      <h1 class="c-heading--lv1">パスワード設定</h1>
      <MBTextField
        v-model="form.password"
        :label="$t('label.signup.password')"
        name="password"
        :type="showPassword ? 'password' : 'text'"
        :disabled="loading"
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
      <MBTextField
        v-model="form.passwordConfirm"
        :label="$t('label.signup.confirmPassword')"
        name="passwordConfirm"
        :type="show ? 'password' : 'text'"
        :disabled="loading"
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
      <div class="c-form__submit__outer">
        <b-button
          :disabled="loading"
          class="c-form__submit c-button"
          type="submit"
        >
          <template>
            <pulse-loader :loading="loading" size="16px"></pulse-loader>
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
import Vue from 'vue'
import { mapWaitingGetters } from 'vue-waiting'
import { notifyError } from '~/util'
export default Vue.extend({
  name: 'SetPassword',
  layout: 'empty',
  data() {
    return {
      form: {
        password: '',
        passwordConfirm: '',
        token: '',
      },
      showPassword: true,
      show: true,
    }
  },
  computed: {
    ...mapWaitingGetters({
      loading: ['setPassword.loading'],
    }),
  },
  methods: {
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
    },
  },
})
</script>
