<template>
  <section class="p-event">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading">イベント</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <form class="p-event__search">
        <input
          class="p-event__search__input c-form-input"
          type="text"
          placeholder="ゲーム検索"
        />
      </form>
      <section v-if="getBooks.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >新着イベント
        </h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article
            v-for="(event, index) in getBooks"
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
        </div>
      </section>
      <section v-if="getBooks.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >締め切りが近いイベント
        </h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article
            v-for="(event, index) in getBooks"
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
        </div>
      </section>
      <section v-if="getBooks.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >ベット数の多いイベント
        </h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article
            v-for="(event, index) in getBooks"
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
        </div>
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
      responsive: [
        {
          breakpoint: 768,
          settings: 'unslick',
        },
      ],
    }
  },
  fetch(ctx) {
    ctx.store.dispatch('book/all', {
      fn: (proxy) => {
        proxy.setParameters({ page: 1, limit: 30 })
      },
    })
  },
  computed: {
    getBooks() {
      return this.$store.getters['book/all']
    },
    pagination() {
      return this.$store.getters['book/pagination']
    },
  },
  mounted() {
    $('[data-js="event-page-slider"]').not('.slick-initialized').slick({
      autoplay: false,
      infinite: true,
      arrows: true,
      dots: false,
      slidesToShow: 3,
      slidesToScroll: 1,
      variableWidth: true,
      responsive: [{
        breakpoint: 768,
        settings: "unslick"
      }]
    });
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
  },
}
</script>
