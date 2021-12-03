<template>
  <main class="l-main main-mobile">
    <section class="p-page">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">メールアドレスの変更</h1>
      </div>
      <div class="c-pageContents l-container--middle change-email">
        <h1
          v-if="showButton"
          style="text-align: center"
          class="text-confirm-email"
        >
          メールアドレスを変更しますか。
        </h1>
        <h1
          v-if="!changeFail && changeSuccess"
          style="text-align: center"
          class="text-confirm-email"
        >
          {{ textSuccess }}
        </h1>
        <h1
          v-if="changeFail"
          style="text-align: center"
          class="text-confirm-email"
        >
          {{ textFail }}
        </h1>
        <div class="c-form__submit__outer">
          <b-button
            v-if="showButton"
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

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'

@Component
export default class ChangeEmail extends Vue {
  token: any = null
  showButton: any = true
  changeSuccess: any = false
  changeFail: any = false
  textSuccess: any = '正常にメールアドレスが変更されました。 '
  textFail: any = '認証URLが有効期限切れです。再度ご確認ください。'

  async onConfirm() {
    const query = this.$route.query
    this.token = query.token
    const resp = await this.$store.dispatch('profile/confirmEmail', {
      data: { token: this.token },
    })
    if (resp) {
      this.showButton = false
      this.changeSuccess = true
    }
    if (!resp) {
      this.changeSuccess = false
      this.showButton = false
      this.changeFail = true
    }
  }

  back() {
    this.$router.push(this.localePath({ name: 'index' }))
  }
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
@media screen and (max-width: 768px) {
  .l-container--middle {
    width: 89.2%;
  }
}
</style>
