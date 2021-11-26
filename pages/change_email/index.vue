<template>
  <main class="l-main main-mobile">
    <section class="p-page">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">メールアドレスの変更</h1>
      </div>
      <div class="c-pageContents l-container--middle change-email">
        <h1 style="text-align: center">Are you want change email?</h1>
        <div class="c-form__submit__outer">
          <b-button
            class="c-form__submit c-button"
            type="submit"
            @click="onConfirm"
          >
            {{ $t('common.send') }}
          </b-button>
        </div>
        <div class="c-form__return">
          <a class="c-form__return__link" href="../">{{
            $t('common.backTop')
          }}</a>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'ChangeEmail',
  data() {
    return {
      token: '',
    }
  },
  methods: {
    onConfirm() {
      const query = this.$route.query
      this.token = query.token
      this.$store.dispatch('profile/confirmEmail', {
        data: { token: this.token },
      })
    },
  },
}
</script>
<style>
.change-email {
  width: 100%;
}
.p-change-button {
  width: 240px;
  padding: 1em;
  border-radius: 100vw;
  background-color: #1628ff;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}
</style>
