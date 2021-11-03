<template>
  <section class="l-container--single">
    <form class="c-form" @submit.prevent="actionSave">
      <h1 class="c-heading--lv1">{{ $t('label.password_reset.title') }}</h1>
      <MBTextField
        v-model="form.password"
        :label="$t('label.password_reset.password')"
        type="password"
        name="password"
        :disabled="loading"
        :error-messages="$errors.first('password')"
      />
      <MBTextField
        v-model="form.passwordConfirm"
        :label="$t('label.password_reset.confirmPassword')"
        type="password"
        name="passwordConfirm"
        :disabled="loading"
        :error-messages="$errors.first('passwordConfirm')"
      />
      <div class="c-form__submit__outer">
        <b-button :disabled="loading" class="c-form__submit c-button" type="submit">
          <template> <pulse-loader :loading="loading" size="16px"></pulse-loader> </template>
          {{ $t('common.reset') }}
        </b-button>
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
import MBTextField from '~/components/MBTextField.vue'
export default Vue.extend({
  name: 'PasswordReset',
  components: { MBTextField },
  layout: 'empty',
  data() {
    return {
      form: {
        token: '',
        password: '',
        passwordConfirm: '',
      },
    }
  },
  computed: {
    ...mapWaitingGetters({
      loading: ['passwordNew.loading'],
    }),
  },
  methods: {
    async actionSave() {
      const query: any = this.$route.query
      this.form.token = query.token
      const response = await this.$store.dispatch('user/passwordNew', {
        data: this.form,
      })
      if (response) {
        await this.$router.push(this.localePath({ name: 'login' }))
      }
    },
  },
})
</script>
