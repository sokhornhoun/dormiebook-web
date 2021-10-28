<template>
  <div>
    <section class="p-top__hero">
      <div class="p-top__hero__text">
        <div
          class="p-top__hero__text__highlight"
          data-js="hero-highlight"
        >
          見出しのテキストにハイライトされている
        </div>
        <div
          class="p-top__hero__text__highlight"
          data-js="hero-highlight"
        >
          オンラインカジノ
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
              >さらに</nuxt-link
            >
          </div>
        </div>
        <div class="p-top__event__list1 p-top__event__list">
          <section v-if="getBooks.length > 0" class="p-event__section">
            <VueSlickCarousel
              ref="slick2"
              :arrows="true"
              :infinite="true"
              :slides-to-show="3"
              :slides-to-scroll="1"
              :center-mode="true"
              :responsive="responsive"
              class="p-event__list"
              data-js="event-page-slider"
              :autoplay="true"
            >
              <article
                v-for="(event, index) in getBooks"
                :key="index"
                class="p-event__item"
              >
                <a class="p-event__link" @click="showBookDetail">
                  <time class="p-event__postdate" datetime="2021-05-08">
                    {{ event.postDate | simpleDateFormat }}
                  </time>
                  <img src="@/assets/images/common/banner-event.png" />
                  <div :class="getState(event.status)">
                    <div class="p-event__status">{{ event.status }}</div>
                    <time class="p-event__deadline" datetime="2021-05-31">
                      {{
                        event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm')
                      }}まで
                    </time>
                  </div>
                </a>
              </article>
            </VueSlickCarousel>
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
              >さらに</nuxt-link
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
              <div class="c-topics__label -new">{{ news.tags[0].name }}</div>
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
import VueSlickCarousel from 'vue-slick-carousel'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'
import * as $ from '@/assets/js/libraries'
export default {
  name: 'Index',
  components: { VueSlickCarousel },
  data() {
    return {
      responsive: [
        {
          breakpoint: 768,
          settings: 'unslick',
        },
      ],
    }
  },
  async fetch({ store }) {
    await store.dispatch('news/all', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 10 })
      },
    })
    await store.dispatch('book/all', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30 })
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
    $('[data-js="hero-highlight"]').addClass('is-highlight');
    $('.p-top__hero').addClass('is-active');
    $('.p-top__hero__slider__picture').addClass('is-active');
  },
  methods: {
    showItem(id) {
      this.$router.push(this.localePath({ name: 'news-id', params: { id } }))
    },
    showBookDetail() {
      this.$router.push(
        this.localePath({ name: 'book-id', params: { id: 'simple' } })
      )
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
  },
}
</script>
