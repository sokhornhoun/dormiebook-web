<template>
  <section class="p-news">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading cap_menu">ニュース</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <div v-for="(item, index) in news" :key="index" class="p-news__list">
        <article class="p-news__item c-topics__item">
          <a class="c-topics__link" @click="showItem(item.id)">
            <time class="c-topics__date" datetime="2021-01-01">
              {{ item.postedAt | simpleDateFormat('YYYY/MM/DD') }}</time
            >
            <div class="news-tags">
              <div class="c-topics__label -new">
                {{ item.tags[0].name }}
              </div>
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
</template>
<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'

@Component
export default class NewsList extends Vue {
  page = 1
  limit = 10

  async fetch(ctx: Context): Promise<void> {
    const postedAt = new Date(
      ctx.$moment().format('YYYY/MM/DD HH:mm:ss Z')
    ).toISOString()
    await ctx.store.dispatch('news/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 10, postedAt })
      },
    })
  }

  get news() {
    return this.$store.getters['news/all']
  }

  get pagination() {
    return this.$store.getters['news/pagination']
  }

  async fetchNews(page: number) {
    const postedAt = new Date(
      this.$moment().format('YYYY/MM/DD HH:mm:ss Z')
    ).toISOString()
    await this.$store.dispatch('news/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page, limit: 10, postedAt })
      },
    })
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    })
  }

  showItem(id: string) {
    this.$router.push(this.localePath({ name: 'news-id', params: { id } }))
  }
}
</script>
