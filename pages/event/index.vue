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
        <h2 class="p-event__section__heading"><i class="p-event__section__heading__symbol -new" aria-hidden="true"></i>新着イベント</h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -voting">
                <div class="p-event__status">投票受付中</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -votingends">
                <div class="p-event__status">投票終了</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -finish">
                <div class="p-event__status">イベント終了</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -voting">
                <div class="p-event__status">投票受付中</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
        </div>
      </section>
      <section class="p-event__section">
        <h2 class="p-event__section__heading"><i class="p-event__section__heading__symbol -deadline" aria-hidden="true"></i>締め切りが近いイベント</h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -voting">
                <div class="p-event__status">投票受付中</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -votingends">
                <div class="p-event__status">投票終了</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -finish">
                <div class="p-event__status">イベント終了</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
          <article class="p-event__item">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08">2021/05/08</time>
              <img src="@/assets/images/common/banner-event.png">
              <div class="p-event__status__outer -voting">
                <div class="p-event__status">投票受付中</div>
                <time class="p-event__deadline" datetime="2021-05-31">2021/05/31 00:00まで</time>
              </div>
            </a>
          </article>
        </div>
      </section>
      <section class="p-event__section">
        <h2 class="p-event__section__heading"><i class="p-event__section__heading__symbol -bet" aria-hidden="true"></i>ベット数の多いイベント</h2>
        <div class="p-event__list" data-js="event-page-slider">
          <article v-for="(event, index) in eventBets " class="p-event__item" :key="index">
            <a class="p-event__link" href="../event/detail/">
              <time class="p-event__postdate" datetime="2021-05-08"> {{ event.date }} </time>
              <img :src="event.image">
              <div class="p-event__status__outer -voting">
                <div class="p-event__status"> {{ event.status }} </div>
                <time class="p-event__deadline" datetime="2021-05-31"> {{ event.deadline }} </time>
              </div>
            </a>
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
      eventBets: [
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: '投票受付中',
          deadline: '2021/05/31 00:00まで',
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: '投票終了',
          deadline: '2021/05/31 00:00まで',
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: 'イベント終了',
          deadline: '2021/05/31 00:00まで',
        },
        {
          image: require('@/assets/images/common/banner-event.png'),
          data: '2021/05/08',
          status: '投票受付中',
          deadline: '2021/05/31 00:00まで',
        }
      ],
    }
  }
})
</script>
