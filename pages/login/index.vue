<template>
  <main class="l-main">
    <section class="l-container--single">
      <form class="c-form" @submit.prevent="authenticate">
        <h1 class="c-heading--lv1">{{ $t('label.login.login') }}</h1>
        <div class="c-form__item">
          <div class="c-form__title">{{ $t('label.login.identifier') }}</div>
          <div class="c-form__body">
            <input
              v-model="form.identifier"
              :invalid-feedback="$errors.first('identifier')"
              :state="$errors.nullState('identifier')"
              class="c-form-input"
              type="text"
            />
          </div>
        </div>
        <div class="c-form__item">
          <dt class="c-form__title">{{ $t('label.login.password') }}</dt>
          <dd class="c-form__body">
            <input
              v-model="form.password"
              :invalid-feedback="$errors.first('password')"
              :state="$errors.nullState('password')"
              class="c-form-input"
              type="password"
            />
          </dd>
        </div>
        <div class="c-form-forget">
          <nuxt-link
            class="c-form__suggest__link"
            :to="localePath({ name: 'reminder' })"
            >パスワード忘れ</nuxt-link
          >
        </div>
        <div class="c-form__item"><recaptcha /></div>
        <div class="c-form__submit__outer">
          <button class="c-form__submit c-button" type="submit">
            <template v-if="authLoading"> <b-spinner small /> </template>
            {{ $t('label.login.login') }}
          </button>
        </div>
        <div class="c-form__suggest">
          アカウントをお持ちでない方は
          <nuxt-link
            :to="localePath({ name: 'signup' })"
            class="c-form__suggest__link"
          >
            サインアップ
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
  </main>
</template>

<script lang="ts">
import Vue from 'vue'
import { mapWaitingGetters } from 'vue-waiting'
import { notifyError } from '~/util'
export default Vue.extend({
  name: 'Login',
  layout: 'empty',
  data() {
    return {
      form: {
        identifier: '',
        password: '',
        token: '',
      },
    }
  },
  computed: {
    ...mapWaitingGetters({
      authLoading: ['authentication.loading'],
    }),
  },
  methods: {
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
        notifyError({ text: 'Please confirm you are not a robot.' })
      }
    },
  },
})
</script>
