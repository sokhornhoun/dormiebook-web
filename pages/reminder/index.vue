<template>
  <section class="l-container--single">
    <form class="c-form" @submit.prevent="actionSave">
      <h1 class="c-heading--lv1">{{ $t('label.reminder.title') }}</h1>
      <MBTextField v-model="email" :label="$t('label.reminder.email')" :error-messages="$errors.first('email')" name="password" />
      <div class="c-form__submit__outer">
        <button class="c-form__submit c-button" type="submit">{{ $t('common.send') }}</button>
      </div>
    </form>
    <div class="c-form__return"><a class="c-form__return__link" href="../">{{ $t('common.backTop') }}</a></div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'
import MBTextField from '~/components/MBTextField.vue'
export default Vue.extend({
  name: 'Reminder',
  components: { MBTextField },
  data() {
    return {
      email: '',
    }
  },
  methods: {
    async actionSave() {
      await this.$store.dispatch('user/reminderEmail', { data: { email: this.email } })
    }
  }
})
</script>

