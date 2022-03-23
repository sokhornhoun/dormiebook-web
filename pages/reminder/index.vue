<template>
  <section class="l-container--single">
    <form class="c-form" @submit.prevent="actionSave">
      <h1 class="c-heading--lv1 cap_menu">{{ $t('label.reminder.title') }}</h1>
      <MBTextField
        v-model="form.email"
        :label="$t('label.reminder.email')"
        :error-messages="$errors.first('email')"
        class="cap_menu"
        name="email"
        :disabled="$waiting.is('reminder.loading')"
      />
      <div class="c-form__item"><recaptcha /></div>
      <div class="c-form__submit__outer">
        <b-button
          :disabled="$waiting.is('reminder.loading')"
          class="c-form__submit c-button cap_menu"
          type="submit"
        >
          <template>
            <pulse-loader
              :loading="$waiting.is('reminder.loading')"
              size="16px"
            ></pulse-loader>
          </template>
          {{ $t('common.send') }}
        </b-button>
      </div>
      <div class="translate__box l-login__button__lang l-login-lang">
        <common-google-translate style="color: #ff3636" />
      </div>
    </form>
    <div class="c-form__return">
      <nuxt-link
        class="c-form__return__link"
        :to="localePath({ name: 'index' })"
        >{{ $t('common.backTop') }}</nuxt-link
      >
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'
import { notifyError } from '~/util'

@Component({
  layout: 'empty',
})
export default class Reminder extends Vue {
  form = {
    email: '',
    token: '',
  }

  async actionSave() {
    try {
      this.form.token = await this.$recaptcha.getResponse()
      await this.$store.dispatch('user/reminderEmail', { data: this.form })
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
