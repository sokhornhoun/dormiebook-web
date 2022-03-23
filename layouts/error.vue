<template>
  <section class="p-page">
    <common-google-translate style="display: none;" />
    <div class="c-pageTitle"></div>
    <div class="c-pageContents l-container--middle">
      <div v-if="error.statusCode === 404">
        <h1 class="heading-notFound">404</h1>
        <p class="heading-notFound">
          Not Found !<br />
          お探しのページが見つかりませんでした。<br />
          申し訳ありません、お探しのページが見つかりませんでした。<br />
          お手数ですが、TOPページから再度検索をお願いします。<br />
        </p>
      </div>
      <div v-else>An error occurred</div>
      <nuxt-link :to="localePath({ name: '/' })" class="notFound__nav__link"
        >トップページに戻る</nuxt-link
      >
    </div>
  </section>
</template>

<script>
export default {
  props: {
    error: {
      type: Object,
      default: () => {},
    },
  },
}
</script>
