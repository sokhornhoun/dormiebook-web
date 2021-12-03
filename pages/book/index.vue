<template>
  <section class="p-event">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading">ブック一覧</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <section v-if="newest.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >新着イベント
        </h2>
        <common-simple-slick-open
          :key="`${slickKey}-${newest.length}`"
          class="p-event__list"
          :slick-setting="slickSetting"
        >
          <article
            v-for="(event, index) in newest"
            :key="index"
            class="p-event__item"
          >
            <nuxt-link
              :to="localePath({ name: 'book-id', params: { id: event.id } })"
              class="p-event__link"
            >
              <time class="p-event__postdate" datetime="2021-05-08">
                {{ event.postDate | simpleDateFormat }}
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
                  style="font-size: 12px"
                >
                  {{ getStatus(event.status) }}
                </div>
                <div v-else class="p-event__status">
                  {{ getStatus(event.status) }}
                </div>
                <time class="p-event__deadline" datetime="2021-05-31">
                  {{ event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm') }}
                  まで
                </time>
              </div>
            </nuxt-link>
          </article>
        </common-simple-slick-open>
      </section>
      <section v-if="nearestDeadline.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >締め切りが近いイベント
        </h2>
        <common-simple-slick-result
          :key="`${slickKey}-${nearestDeadline.length}`"
          :slick-setting="slickSetting"
          class="p-event__list"
        >
          <article
            v-for="(event, index) in nearestDeadline"
            :key="index"
            class="p-event__item"
          >
            <nuxt-link
              :to="localePath({ name: 'book-id', params: { id: event.id } })"
              class="p-event__link"
            >
              <time class="p-event__postdate" datetime="2021-05-08">
                {{ event.postDate | simpleDateFormat }}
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
                  style="font-size: 12px"
                >
                  {{ getStatus(event.status) }}
                </div>
                <div v-else class="p-event__status">
                  {{ getStatus(event.status) }}
                </div>
                <time class="p-event__deadline" datetime="2021-05-31">
                  {{ event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm') }}
                  まで
                </time>
              </div>
            </nuxt-link>
          </article>
        </common-simple-slick-result>
      </section>
      <section v-if="bets.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >ベット数の多いイベント
        </h2>
        <common-simple-slick
          :key="`${slickKey}-${bets.length}`"
          :slick-setting="slickSetting"
          class="p-event__list"
        >
          <article
            v-for="(event, index) in bets"
            :key="index"
            class="p-event__item"
          >
            <nuxt-link
              :to="localePath({ name: 'book-id', params: { id: event.id } })"
              class="p-event__link"
            >
              <time class="p-event__postdate" datetime="2021-05-08">
                {{ event.postDate | simpleDateFormat }}
              </time>
              <div class="book-itemA">
                <div class="img-itemA"><img :src="event.itemA" alt="" /></div>
              </div>
              <div class="book-itemB">
                <div class="img-itemB"><img :src="event.itemB" alt="" /></div>
              </div>
              <div :class="getState(event.status)">
                <div
                  v-if="event.status === 'Canceled'"
                  class="p-event__status"
                  style="font-size: 12px"
                >
                  {{ getStatus(event.status) }}
                </div>
                <div v-else class="p-event__status">
                  {{ getStatus(event.status) }}
                </div>
                <time class="p-event__deadline" datetime="2021-05-31">
                  {{ event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm') }}
                  まで
                </time>
              </div>
            </nuxt-link>
          </article>
        </common-simple-slick>
      </section>
    </div>
  </section>
</template>

<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'Event',
  data() {
    return {
      slickKey: 0,
      slickSetting: 'unslick',
    }
  },
  fetch(ctx) {
    const now = new Date(
      ctx.$moment().format('YYYY/MM/DD HH:mm:ss Z')
    ).toISOString()
    ctx.store.dispatch('book/newest', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30, now })
      },
    })
    ctx.store.dispatch('book/nearestDeadline', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30, now })
      },
    })
    ctx.store.dispatch('book/bets', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30 })
      },
    })
  },
  computed: {
    newest() {
      return this.$store.getters['book/newest']
    },
    newestPagination() {
      return this.$store.getters['book/newestPagination']
    },
    nearestDeadline() {
      return this.$store.getters['book/nearestDeadline']
    },
    nearestDeadlinePagination() {
      return this.$store.getters['book/nearestDeadlinePagination']
    },
    bets() {
      return this.$store.getters['book/bets']
    },
    betsPagination() {
      return this.$store.getters['book/betsPagination']
    },
  },
  mounted() {
    this.slickRe()
    window.addEventListener('orientationchange', this.handleOrientationChange)
  },
  methods: {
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
    slickRe() {
      $('.p-event__list').slick('refresh')
    },
  },
}
</script>
<style>
@media (min-width: 576px) and (max-width: 767px) {
  .img-itemA {
    position: relative;
    height: 163px;
    clip-path: polygon(0 0, 100% 0, 26% 202%, 0 109%);
    z-index: -1;
    width: 349px;
  }
  .img-itemB {
    position: relative;
    width: 589px;
    height: 163px;
    clip-path: polygon(69% 100%, 69% 0, 0% 0%, 0 100%);
    margin-top: -163px;
    margin-left: -201px;
    z-index: -3;
  }
}
</style>
