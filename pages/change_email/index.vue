<template>
  <main class="l-main main-mobile">
    <section class="p-page">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">メールアドレスの変更</h1>
      </div>
      <div class="c-pageContents l-container--middle change-email">
        <h1 style="text-align: center">メールアドレスを変更しますか。</h1>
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

  onConfirm() {
    const query = this.$route.query
    this.token = query.token
    this.$store.dispatch('profile/confirmEmail', {
      data: { token: this.token },
    })
    this.showButton = false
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
