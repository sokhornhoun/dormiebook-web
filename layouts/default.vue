<template>
  <div class="l-bodyInner">
    <div class="l-container--huge">
      <navigation-main-manu />
      <div class="l-header__overlay"></div>
      <main class="l-main is-top">
        <nuxt />
      </main>
    </div>
    <navigation-app-footer />
  </div>
</template>

<script>
export default {
  data() {
    return {
      drawer: null,
      fixed: false,
      title: 'DORMIEBOOK',
      items: [
        {
          icon: 'mdi-account',
          title: 'Users',
          to: '/users',
        },
        {
          icon: 'mdi-view-grid-outline',
          title: 'News',
          to: '/news',
        },
      ],
    }
  },
}
</script>
