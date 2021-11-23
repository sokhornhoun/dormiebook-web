<template>
  <main class="l-main">
    <section class="p-news">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">ニュース</h1>
      </div>
      <div class="c-pageContents l-container--middle">
        <div v-for="(item, index) in news" :key="index" class="p-news__list">
          <article class="p-news__item c-topics__item">
            <a class="c-topics__link" @click="showItem(item.id)">
              <time class="c-topics__date" datetime="2021-01-01">
                {{ item.postedAt | simpleDateFormat('YYYY/MM/DD') }}</time
              >
              <div class="c-topics__label -new">
                {{ item.tags[0].name }}
              </div>
              <div class="c-topics__title">
                {{ item.title }}
              </div>
            </a>
          </article>
        </div>
        <div class="c-pager">
          <common-pagination
            :current-page="pagination.page"
            :per-page="pagination.limit"
            :records="pagination.total"
            @page-click="fetchNews"
          />
        </div>
      </div>
    </section>
  </main>
</template>
<script lang="ts">
import Vue from 'vue'
import { Context } from '@nuxt/types'

export default Vue.extend({
  name: 'News',
  data() {
    return {
      page: 1,
      limit: 10,
    }
  },
  fetch(ctx: Context): Promise<void> | void {
    const postedAt = new Date(ctx.$moment().format('YYYY/MM/DD HH:mm:ss Z')).toISOString()
    ctx.store.dispatch('news/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 10, postedAt })
      },
    })
  },
  computed: {
    news() {
      return this.$store.getters['news/all']
    },
    pagination() {
      return this.$store.getters['news/pagination']
    },
  },
  methods: {
    async fetchNews(page: number) {
      const postedAt = new Date(this.$moment().format('YYYY/MM/DD HH:mm:ss Z')).toISOString()
      await this.$store.dispatch('news/all', {
        fn: (proxy: any) => {
          proxy.setParameters({ page, limit: 10, postedAt })
        },
      })
      window.scrollTo(0, 0)
    },
    showItem(id: string) {
      this.$router.push(this.localePath({ name: 'news-id', params: { id } }))
    },
  },
})
</script>
