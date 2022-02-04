<template>
  <div class="l-bodyInner">
    <div class="l-container--huge">
      <navigation-app-header />
      <div class="l-header__overlay"></div>
      <notifications />
      <main class="l-main is-top">
        <nuxt />
      </main>
    </div>
    <navigation-app-footer />
  </div>
</template>
<script>
import sse from '~/mixins/sse'
export default  {
  mixins: [sse],
  moment() {
    this.forceLogout()
  }
}
</script>
