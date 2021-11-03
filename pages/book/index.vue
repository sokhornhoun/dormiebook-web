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
          :key="'slickKey' + slickKey"
          class="p-event__list"
          :slick-setting="slickSetting"
        >
          <article
            v-for="(event, index) in newest"
            :key="index"
            class="p-event__item"
          >
            <a class="p-event__link">
              <time class="p-event__postdate" datetime="2021-05-08">
                {{ event.postDate | simpleDateFormat }}
              </time>
              <div class="book-itemA">
                <div class="book-imageA">
                  <img src="@/assets/images/common/banner-event.png" />
                </div>
              </div>
              <div class="book-itemB">
                <div class="book-imageB">
                  <!--                <img src="@/assets/images/common/banner-event.png" />-->
                </div>
              </div>
              <div :class="getState(event.status)">
                <div class="p-event__status">{{ getStatus(event.status) }}</div>
                <time class="p-event__deadline" datetime="2021-05-31">
                  {{ event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm') }}
                  まで
                </time>
              </div>
            </a>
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
          :key="'slickKey' + slickKey"
          :slick-setting="slickSetting"
          class="p-event__list"
        >
          <article
            v-for="(event, index) in nearestDeadline"
            :key="index"
            class="p-event__item"
          >
            <a class="p-event__link">
              <time class="p-event__postdate" datetime="2021-05-08">
                {{ event.postDate | simpleDateFormat }}
              </time>
              <img src="@/assets/images/common/banner-event.png" />
              <div :class="getState(event.status)">
                <div class="p-event__status">{{ getStatus(event.status) }}</div>
                <time class="p-event__deadline" datetime="2021-05-31">
                  {{ event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm') }}
                  まで
                </time>
              </div>
            </a>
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
          :key="'slickKey' + slickKey"
          :slick-setting="slickSetting"
          class="p-event__list"
        >
          <article
            v-for="(event, index) in bets"
            :key="index"
            class="p-event__item"
          >
            <a class="p-event__link">
              <time class="p-event__postdate" datetime="2021-05-08">
                {{ event.postDate | simpleDateFormat }}
              </time>
              <img src="@/assets/images/common/banner-event.png" />
              <div :class="getState(event.status)">
                <div class="p-event__status">{{ getStatus(event.status) }}</div>
                <time class="p-event__deadline" datetime="2021-05-31">
                  {{ event.deadline | simpleDateFormat('YYYY/MM/DD HH:mm') }}
                  まで
                </time>
              </div>
            </a>
          </article>
        </common-simple-slick>
      </section>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Event',
  data() {
    return {
      slickKey: 0,
      slickSetting: 'unslick',
    }
  },
  fetch(ctx) {
    ctx.store.dispatch('book/newest', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30 })
      },
    })
    ctx.store.dispatch('book/nearestDeadline', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30 })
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
          statusJapan = '投票終了'
          break
        case 'Result':
          statusJapan = 'イベント終了'
          break
        case 'Canceled':
          statusJapan = 'イベントキャンセル'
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
<style>
.book-itemA {
  width: 212px;
}
.book-itemB {
  width: 205px;
  float: right;
}
.book-imageA {
  width: -webkit-fill-available;
  border-left: 1px solid transparent;
  border-right: 130px solid transparent;
  border-top: 164px solid #555;
}
.book-imageA img {
  width: 100%;
  height: 154px;
}
.book-imageB {
  width: -webkit-fill-available;
  border-left: 130px solid transparent;
  border-right: 0 solid transparent;
  border-bottom: 165px solid #d82121;
  margin-top: -165px;
}
.book-imageB img {
  width: 100%;
  height: 154px;
}
</style>
