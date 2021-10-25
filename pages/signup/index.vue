<template>
  <main class="l-main">
    <section class="l-container--single">
      <form ref="form" class="c-form" @submit.prevent="register">
        <h1 class="c-heading--lv1">{{ $t('label.signup.title') }}</h1>
        <MBTextField
          v-model="form.username"
          :label="$t('label.signup.username')"
          name="username"
          :error-messages="$errors.first('username')"
        />
        <MBTextField
          v-model="form.email"
          :label="$t('label.signup.email')"
          type="email"
          name="email"
          :error-messages="$errors.first('email')"
        />
        <div class="c-form__item"><recaptcha /></div>
        <div class="c-form__submit__outer">
          <button class="c-form__submit c-button" type="submit">
            サインアップ
          </button>
        </div>
        <div class="c-form__suggest">
          アカウントをお持ちの方は<a
            class="c-form__suggest__link"
            href="../login/"
            >ログイン</a
          >
        </div>
      </form>
      <div class="c-form__return">
        <a class="c-form__return__link" href="../">トップへ戻る</a>
      </div>
    </section>
  </main>
</template>

<script lang="ts">
import Vue from 'vue'
import { mapWaitingGetters } from 'vue-waiting'
import { notifyError } from '~/util'
import MBTextField from '~/components/MBTextField.vue'
export default Vue.extend({
  name: 'Signup',
  components: { MBTextField },
  layout: 'empty',
  data() {
    return {
      form: {
        username: '',
        email: '',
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
        notifyError({ text: 'Please confirm you are not a robot.' })
      }
    },
  },
})
</script>
