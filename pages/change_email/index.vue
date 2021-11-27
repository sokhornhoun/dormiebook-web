<template>
  <main class="l-main main-mobile">
    <section class="p-page">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">Change Email</h1>
      </div>
      <div class="c-pageContents l-container--middle change-email">
        <h1>Are you want change email?</h1>
        <button
          class="p-memberEdit__form__button"
          type="submit"
          @click="onConfirm"
        >
          Yes
        </button>
        <button class="p-change-button" @click="back">No</button>
      </div>
    </section>
  </main>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'

@Component
export default class ChangeEmail extends Vue {
  token: any = null

  onConfirm() {
    const query = this.$route.query
    this.token = query.token
    this.$store.dispatch('profile/confirmEmail', {
      data: { token: this.token },
    })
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
</style>
