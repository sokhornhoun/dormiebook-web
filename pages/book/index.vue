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
      <section class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >新着イベント
        </h2>
        <div class="p-event__list" data-js="event-page-slider">
          <VueSlickCarousel
            ref="slick"
            :arrows="true"
            :infinite="true"
            :slides-to-show="3"
            :slides-to-scroll="1"
            :center-mode="true"
            :responsive="responsive"
            class="p-event__list"
            data-js="event-page-slider"
          >
            <article
              v-for="(event, index) in eventBets"
              :key="index"
              class="p-event__item"
            >
              <a class="p-event__link" @click="showBookDetail">
                <time class="p-event__postdate" datetime="2021-05-08">
                  {{ event.date }}
                </time>
                <img :src="event.image" />
                <div :class="event.state">
                  <div class="p-event__status">{{ event.status }}</div>
                  <time class="p-event__deadline" datetime="2021-05-31">
                    {{ event.deadline }}
                  </time>
                </div>
              </a>
            </article>
          </VueSlickCarousel>
        </div>
      </section>
      <section class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >締め切りが近いイベント
        </h2>
        <div class="p-event__list" data-js="event-page-slider">
          <VueSlickCarousel
            ref="slick"
            :arrows="true"
            :infinite="true"
            :slides-to-show="3"
            :slides-to-scroll="1"
            :center-mode="true"
            :responsive="responsive"
            class="p-event__list"
            data-js="event-page-slider"
          >
            <article
              v-for="(event, index) in eventBets"
              :key="index"
              class="p-event__item"
            >
              <a class="p-event__link" @click="showBookDetail">
                <time class="p-event__postdate" datetime="2021-05-08">
                  {{ event.date }}
                </time>
                <img :src="event.image" />
                <div :class="event.state">
                  <div class="p-event__status">{{ event.status }}</div>
                  <time class="p-event__deadline" datetime="2021-05-31">
                    {{ event.deadline }}
                  </time>
                </div>
              </a>
            </article>
          </VueSlickCarousel>
        </div>
      </section>
      <section class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >ベット数の多いイベント
        </h2>
        <VueSlickCarousel
          ref="slick"
          :arrows="true"
          :infinite="true"
          :slides-to-show="3"
          :slides-to-scroll="1"
          :center-mode="true"
          :responsive="responsive"
          class="p-event__list"
          data-js="event-page-slider"
        >
          <article
            v-for="(event, index) in eventBets"
            :key="index"
            class="p-event__item"
          >
            <a class="p-event__link" @click="showBookDetail">
              <time class="p-event__postdate" datetime="2021-05-08">
                {{ event.date }}
              </time>
              <img :src="event.image" />
              <div :class="event.state">
                <div class="p-event__status">{{ event.status }}</div>
                <time class="p-event__deadline" datetime="2021-05-31">
                  {{ event.deadline }}
                </time>
              </div>
            </a>
          </article>
        </VueSlickCarousel>
      </section>
      <div class="p-event__toall c-button__outer">
        <a class="p-event__toall__button c-button" href="../DUMMY"
          >全てのイベントを見る</a
        >
      </div>
    </div>
  </section>
</template>

<script>
import VueSlickCarousel from 'vue-slick-carousel'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'
export default {
  name: 'Event',
  // doc prop | https://github.com/gs-shop/vue-slick-carousel/blob/master/src/defaultProps.js
  components: { VueSlickCarousel },
  data() {
    return {
      responsive: [
        {
          breakpoint: 768,
          settings: 'unslick',
        },
      ],
      eventBets: [
        {
          image: require('@/assets/images/common/banner-event.png'),
          date: '2021/05/08',
          status: '投票受付中',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -voting',
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          date: '2021/05/08',
          status: '投票終了',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -votingends',
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: 'イベント終了',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -finish',
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          date: '2021/05/08',
          status: '投票受付中',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -voting',
        },
      ],
    }
  },
  methods: {
    showBookDetail() {
      this.$router.push(this.localePath({ name: 'book-id', params: { id: 'simple' } }))
    },
  }
}
</script>
