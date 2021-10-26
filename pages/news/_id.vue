<template>
  <main class="l-main">
    <section class="p-news">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">ニュース</h1>
      </div>
      <div class="c-pageContents l-container--middle">
        <article class="p-news__article">
          <div class="p-news_tags">
            <div
              v-for="tags in detail.tags"
              :key="tags.id"
              class="p-news__article__tags"
            >
              {{ tags.name }}
            </div>
          </div>
          <h2 class="p-news__article__title">
            {{ detail.title }}
          </h2>
          <div class="p-news__article__info">
            <time class="p-news__article__date" datetime="2021-01-01">
              {{ detail.postedAt | simpleDateFormat('YYYY/MM/DD HH:MM') }}</time
            >
            <div class="p-news__article__label c-topics__label -new">新着</div>
          </div>
          <div class="p-news__article__body">
            <img :src="detail.icon" class="p-news-img" />
            <p>
              {{ detail.content }}
            </p>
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
  </main>
</template>

<script lang="ts">
import Vue from 'vue'
import { Context } from '@nuxt/types'
export default Vue.extend({
  name: 'NewsDetail',
  fetch(ctx: Context): Promise<void> | void {
    const { id } = ctx.params
    ctx.store.dispatch('news/detail', id)
  },
  computed: {
    detail() {
      return this.$store.getters['news/detail']
    },
  },
})
</script>
