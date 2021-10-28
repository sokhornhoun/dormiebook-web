<template>
  <main class="l-main">
    <section class="l-container--single">
      <form class="c-form" @submit.prevent="onSetPassword">
        <h1 class="c-heading--lv1">パスワード設定</h1>
        <dl class="c-form__item">
          <dt class="c-form__title">パスワード</dt>
          <dd class="c-form__body">
            <input
              v-model="form.password"
              class="c-form-input"
              type="password"
            />
          </dd>
        </dl>
        <dl class="c-form__item">
          <dt class="c-form__title">パスワード(確認)</dt>
          <dd class="c-form__body">
            <input
              v-model="form.passwordConfirm"
              class="c-form-input"
              type="password"
            />
          </dd>
        </dl>
        <div class="c-form__submit__outer">
          <button class="c-form__submit c-button" type="submit">登録</button>
        </div>
        <div class="c-form__suggest">
          アカウントをお持ちの方は<a class="c-form__suggest__link" href="/login"
            >ログイン</a
          >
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
  name: 'SetPassword',
  layout: 'empty',
  data() {
    return {
      form: {
        password: '',
        passwordConfirm: '',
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
