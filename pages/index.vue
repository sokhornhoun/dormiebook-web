<template>
  <div>
    <section class="p-top__hero">
      <div class="p-top__hero__text">
        <div class="p-top__hero__text__highlight" data-js="hero-highlight">
          見出しのテキストにハイライトされている
        </div>
        <div class="p-top__hero__text__highlight" data-js="hero-highlight">
          オンライン予想
        </div>
      </div>
      <ul class="p-top__hero__slider" data-js="slick">
        <li class="p-top__hero__slider__item">
          <div class="p-top__hero__slider__picture">
            <img src="@/assets/images/common/hero.png" />
          </div>
        </li>
      </ul>
    </section>
    <div class="p-top__contents l-container--middle">
      <section class="p-top__event p-top__section">
        <div class="p-top__section__heading__outer">
          <h2 class="p-top__section__heading">新着イベント</h2>
          <div class="p-top__section__more is-sp">
            <nuxt-link
              :to="localePath({ name: 'book' })"
              class="p-top__section__more__button"
              >もっと見る</nuxt-link
            >
          </div>
        </div>
        <div class="p-top__event__list1 p-top__event__list">
          <section v-if="getBooks.length > 0" class="p-event__section">
            <common-simple-slick-open
              :key="'slickKey' + slickKey"
              :slick-setting="slickSetting"
            >
              <article
                v-for="(event, index) in getBooks"
                :key="index"
                class="p-event__item"
              >
                <nuxt-link
                  :to="
                    localePath({ name: 'book-id', params: { id: event.id } })
                  "
                  class="p-event__link"
                >
                  <time class="p-event__postdate" datetime="2021-05-08">
                    {{ event.deadline | simpleDateFormat }}
                  </time>
                  <div class="book-itemA">
                    <div class="img-itemA"><img :src="event.itemA" /></div>
                  </div>
                  <div class="book-itemB">
                    <div class="img-itemB"><img :src="event.itemB" /></div>
                  </div>
                  <div :class="getState(event.status)">
                    <div
                      v-if="event.status === 'Canceled'"
                      class="p-event__status"
                      style="font-size: 12px; padding: 3px"
                    >
                      {{ getStatus(event.status) }}
                    </div>
                    <div v-else class="p-event__status">
                      {{ getStatus(event.status) }}
                    </div>
                    <time class="p-event__deadline" datetime="2021-05-31">
                      {{
                        event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm')
                      }}まで
                    </time>
                  </div>
                </nuxt-link>
              </article>
            </common-simple-slick-open>
          </section>
        </div>
      </section>
      <section class="p-top__news p-top__section">
        <div class="p-top__section__heading__outer">
          <h2 class="p-top__section__heading">ニュース</h2>
          <div class="p-top__section__more">
            <nuxt-link
              :to="localePath({ name: 'news' })"
              class="p-top__section__more__button"
              >もっと見る</nuxt-link
            >
          </div>
        </div>
        <div class="p-top__news__list">
          <article
            v-for="(news, index) in getNews"
            :key="index"
            class="p-top__news__item c-topics__item"
          >
            <a class="c-topics__link" @click="showItem(news.id)">
              <time class="c-topics__date" datetime="2021-01-01">
                {{ news.postedAt | simpleDateFormat('YYYY/MM/DD') }}</time
              >
              <div class="top-news-tags">
                <div class="c-topics__label -new">{{ news.tags[0].name }}</div>
              </div>
              <div class="c-topics__title">
                {{ news.title }}
              </div>
            </a>
          </article>
        </div>
      </section>
      <div v-if="!loggedIn" class="p-top__signup">
        <nuxt-link
          :to="localePath({ name: 'signup' })"
          class="p-top__signup__button c-button"
          ><span class="p-top__signup__button__emphasis">登録無料！</span
          >サインアップはこちらから</nuxt-link
        >
      </div>
    </div>
  </div>
</template>
<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'Index',
  data() {
    return {
      slickKey: 0,
      slickSetting: 'unslick',
    }
  },
  async fetch(ctx) {
    const postedAt = new Date(ctx.$moment().format('YYYY/MM/DD HH:mm:ss Z')).toISOString()
    await ctx.store.dispatch('news/all', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 10, postedAt })
      },
    })
    await ctx.store.dispatch('book/all', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30, now: postedAt })
      },
    })
  },
  computed: {
    loggedIn() {
      return this.$auth.loggedIn
    },
    getNews() {
      return this.$store.getters['news/all']
    },
    pagination() {
      return this.$store.getters['news/pagination']
    },
    getBooks() {
      return this.$store.getters['book/all']
    },
  },
  mounted() {
    $('[data-js="hero-highlight"]').addClass('is-highlight')
    $('.p-top__hero').addClass('is-active')
    $('.p-top__hero__slider__picture').addClass('is-active')
    window.addEventListener('orientationchange', this.handleOrientationChange)
  },
  methods: {
    showItem(id) {
      this.$router.push(this.localePath({ name: 'news-id', params: { id } }))
    },
    getState(status) {
      let stateClass = ''
      switch (status) {
        case 'Open':
          stateClass = 'p-event__status__outer -voting'
          break
        case 'Closed':
          stateClass = 'p-event__status__outer -votingends'
          break
        case 'Result':
          stateClass = 'p-event__status__outer -finish'
          break
        case 'Canceled':
          stateClass = 'p-event__status__outer -votingends'
          break
        default:
          stateClass = 'p-event__status__outer -voting'
      }
      return stateClass
    },
    getStatus(status) {
      let statusJapan = ''
      switch (status) {
        case 'Open':
          statusJapan = '投票受付中'
          break
        case 'Closed':
          statusJapan = '投票締め切り'
          break
        case 'Result':
          statusJapan = '結果発表'
          break
        case 'Canceled':
          statusJapan = '投票中止'
          break
        default:
          statusJapan = '投票受付中'
      }
      return statusJapan
    },
    handleOrientationChange() {
      const orientation = window.screen.orientation.type
      if (orientation === 'portrait-primary') {
        this.slickKey += 1
        this.slickSetting = 'unslick'
      } else if (orientation === 'landscape-primary') {
        this.slickKey -= 1
        this.slickSetting = 'slick'
      }
    },
  },
}
</script>
