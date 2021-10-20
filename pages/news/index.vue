<template>
  <main class="l-main">
    <section class="p-news">
      <div class="c-pageTitle">
        <h1 class="c-pageTitle__heading">ニュース</h1>
      </div>
      <div class="c-pageContents l-container--middle">
        <div v-for="(item, index) in news" :key="index" class="p-news__list">
          <article class="p-news__item c-topics__item">
            <a class="c-topics__link" href="/news/detail/">
              <time class="c-topics__date" datetime="2021-01-01">
                {{ item.postedAt | simpleDateFormat('YYYY-MM-DD') }}</time
              >
              <div class="c-topics__label -new">
                <nuxt-link
                  :to="
                    localePath({
                      name: 'news-id',
                      params: { id: item.id },
                    })
                  "
                  >新着</nuxt-link
                >
              </div>
              <div class="c-topics__title">
                {{ item.title }}
              </div>
            </a>
          </article>
        </div>
        <div class="c-pager">
          <div class="c-pager__item c-pager__control -prev">
            <a
              class="c-pager__link"
              href="../DUMMY"
              aria-label="Page Previous"
            ></a>
          </div>
          <div class="c-pager__item">
            <a class="c-pager__link" href="../DUMMY">1</a>
          </div>
          <div class="c-pager__item">
            <a class="c-pager__link is-current" href="../DUMMY">2</a>
          </div>
          <div class="c-pager__item">
            <a class="c-pager__link" href="../DUMMY">3</a>
          </div>
          <div class="c-pager__item">
            <a class="c-pager__link" href="../DUMMY">4</a>
          </div>
          <div class="c-pager__item">
            <a class="c-pager__link" href="../DUMMY">5</a>
          </div>
          <div class="c-pager__item c-pager__control -next">
            <a class="c-pager__link" href="../DUMMY" aria-label="Page Next"></a>
          </div>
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
      limit: 30,
      options: {},
    }
  },
  fetch(ctx: Context): Promise<void> | void {
    ctx.store.dispatch('news/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 30 })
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
  watch: {
    options: {
      handler(this: any, options: any) {
        const { page, itemsPerPage } = options
        if (this.limit === itemsPerPage && this.page === page) {
          return
        }
        this.limit = itemsPerPage
        this.page = page
        this.fetchNews()
      },
      deep: true,
    },
  },
  methods: {
    async fetchNews() {
      await this.$store.dispatch('news/all', {
        fn: (proxy: any) => {
          proxy.setParameters({ page: this.page, limit: this.limit })
        },
      })
    },
    // showItem(id: string) {
    //   this.$router.push(this.localePath({ name: 'news-id', params: { id } }))
    // },
  },
})
</script>
