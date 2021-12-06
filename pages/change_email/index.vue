<template>
  <main class="l-main main-mobile">
    <section class="p-page">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">メールアドレス変更</h1>
      </div>
      <div class="c-pageContents l-container--middle change-email">
        <h1
          v-if="changeSuccess"
          style="text-align: center"
          class="text-confirm-email"
        >
          正常にメールアドレスが変更されました。
        </h1>
        <h1
          v-if="changeFail"
          style="text-align: center"
          class="text-confirm-email"
        >
          認証URLが有効期限切れです。再度ご確認ください。
        </h1>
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
import { Context } from '~/node_modules/@nuxt/types'

@Component
export default class ChangeEmail extends Vue {
  token: any = null
  changeSuccess: any = false
  changeFail: any = false
  async asyncData(ctx: Context) {
    const { token } = ctx.route.query
    const resp = await ctx.store.dispatch('profile/confirmEmail', {
      data: { token },
    })
    if (resp) {
      return { changeSuccess: true }
    }
    if (!resp) {
      return { changeFail: true }
    }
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
