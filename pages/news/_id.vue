<template>
  <section class="p-news">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading">ニュース</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <article class="p-news__article">
        <div class="p-news__article__top">
          <time class="p-news__article__date" datetime="2021-01-01">
            {{ detail.postedAt | simpleDateFormat('YYYY/MM/DD HH:mm') }}</time
          >
          <h2 class="p-news__article__title">
            {{ detail.title }}
          </h2>
        </div>
        <div class="p-news__article__info">
          <div class="p-news_tags">
            <div
              v-for="tags in detail.tags"
              :key="tags.id"
              class="p-news__article__label c-topics__label -new"
            >
              {{ tags.name }}
            </div>
          </div>
        </div>
        <div class="p-news__article__body">
          <img :src="detail.icon" class="p-news-img" />
          <div class="p-news-content" v-html="detail.content"></div>
          <div class="p-news__article__picture">
            <b-img :src="detail.icon" alt="" />
          </div>
        </div>
        <div class="p-news__article__return">
          <nuxt-link
            :to="
              localePath({
                name: 'news',
              })
            "
            class="p-news__article__return__button c-button--return"
            >ニュース一覧へ</nuxt-link
          >
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'

@Component
export default class NewsDetail extends Vue {
  async fetch(ctx: Context): Promise<void> {
    const { id } = ctx.params
    await ctx.store.dispatch('news/detail', id)
  }

  get detail() {
    return this.$store.getters['news/detail']
  }
}
</script>
