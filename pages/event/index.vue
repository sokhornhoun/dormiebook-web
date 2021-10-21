<template>
  <section class="p-event">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading">イベント</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <form class="p-event__search">
        <input class="p-event__search__input c-form-input" type="text" placeholder="ゲーム検索">
      </form>
      <section class="p-event__section">
        <h2 class="p-event__section__heading"><i class="p-event__section__heading__symbol -bet" aria-hidden="true"></i>新着イベント</h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article v-for="(event, index) in eventBets " class="p-event__item" :key="index">
            <slick
              ref="slick"
              :options="slickOptions"
            >
              <a class="p-event__link" href="../event/detail/">
                <time class="p-event__postdate" datetime="2021-05-08"> {{ event.date }} </time>
                <img :src="event.image">
                <div :class="event.state">
                  <div class="p-event__status"> {{ event.status }} </div>
                  <time class="p-event__deadline" datetime="2021-05-31"> {{ event.deadline }} </time>
                </div>
              </a>
            </slick>
          </article>
        </div>
      </section>
      <section class="p-event__section">
        <h2 class="p-event__section__heading"><i class="p-event__section__heading__symbol -bet" aria-hidden="true"></i>締め切りが近いイベント</h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article v-for="(event, index) in eventBets " class="p-event__item" :key="index">
            <slick
              ref="slick"
              :options="slickOptions"
            >
              <a class="p-event__link" href="../event/detail/">
                <time class="p-event__postdate" datetime="2021-05-08"> {{ event.date }} </time>
                <img :src="event.image">
                <div :class="event.state">
                  <div class="p-event__status"> {{ event.status }} </div>
                  <time class="p-event__deadline" datetime="2021-05-31"> {{ event.deadline }} </time>
                </div>
              </a>
            </slick>
          </article>
        </div>
      </section>
      <section class="p-event__section">
        <h2 class="p-event__section__heading"><i class="p-event__section__heading__symbol -bet" aria-hidden="true"></i>ベット数の多いイベント</h2>
        <div class="p-event__list" data-js="event-page-slider">
            <article v-for="(event, index) in eventBets " class="p-event__item" :key="index">
              <slick
                ref="slick"
                :options="slickOptions"
              >
              <a class="p-event__link" href="../event/detail/">
                <time class="p-event__postdate" datetime="2021-05-08"> {{ event.date }} </time>
                <img :src="event.image">
                <div :class="event.state">
                  <div class="p-event__status"> {{ event.status }} </div>
                  <time class="p-event__deadline" datetime="2021-05-31"> {{ event.deadline }} </time>
                </div>
              </a>
              </slick>
            </article>
        </div>
      </section>
      <div class="p-event__toall c-button__outer">
        <a class="p-event__toall__button c-button" href="../DUMMY">全てのイベントを見る</a>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'Event',
  data() {
    return {
      slickOptions: {
        autoplay: false,
        infinite: true,
        arrows: true,
        dots: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: 110,
        variableWidth: true,
        responsive: [{
          breakpoint: 768,
          settings: "unslick"
        }]
      },
      eventBets: [
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: '投票受付中',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -voting'
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: '投票終了',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -votingends'
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: 'イベント終了',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -finish'
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: '投票受付中',
          deadline: '2021/05/31 00:00まで',
          state: 'p-event__status__outer -voting'
        }
      ],
    }
  }
})
</script>
