<template>
  <section class="l-container--single">
    <form class="c-form" @submit.prevent="actionSave">
      <h1 class="c-heading--lv1">{{ $t('label.reminder.title') }}</h1>
      <MBTextField
        v-model="form.email"
        :label="$t('label.reminder.email')"
        :error-messages="$errors.first('email')"
        name="email"
        :disabled="loading"
      />
      <div class="c-form__item"><recaptcha /></div>
      <div class="c-form__submit__outer">
        <b-button :disabled="loading" class="c-form__submit c-button" type="submit">
          <template> <pulse-loader :loading="loading" size="16px"></pulse-loader> </template>
          {{ $t('common.send') }}
        </b-button>
      </div>
    </form>
    <div class="c-form__return">
      <a class="c-form__return__link" href="../">{{ $t('common.backTop') }}</a>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'
import { mapWaitingGetters } from 'vue-waiting'
import MBTextField from '~/components/MBTextField.vue'
import { notifyError } from '~/util'
export default Vue.extend({
  name: 'Reminder',
  components: { MBTextField },
  layout: 'empty',
  data() {
    return {
      form: {
        email: '',
        token: '',
      },
    }
  },
  computed: {
    ...mapWaitingGetters({
      loading: ['reminder.loading'],
    }),
  },
  methods: {
    async actionSave() {
      try {
        this.form.token = await this.$recaptcha.getResponse()
        await this.$store.dispatch('user/reminderEmail', { data: this.form })
        await this.$recaptcha.reset()
      } catch (e) {
        notifyError({ text: 'Please confirm you are not a robot.' })
      }
    },
  },
})
</script>
