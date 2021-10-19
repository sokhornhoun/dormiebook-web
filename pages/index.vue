<template>
  <div>
    <section class="p-top__hero">
      <div class="p-top__hero__text">
        <div class="p-top__hero__text__highlight" data-js="hero-highlight">
          見出しのテキストにハイライトされている
        </div>
        <div class="p-top__hero__text__highlight" data-js="hero-highlight">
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
            <a class="p-top__section__more__button" href="./event/">More</a>
          </div>
        </div>
        <div class="p-top__event__list" data-js="event-slider">
          <article class="p-top__event__item">
            <a class="p-top__event__link" href="./event/detail/">
              <time class="p-top__event__postdate" datetime="2021-05-08"
                >2021/05/08</time
              >
              <img src="@/assets/images/common/banner-event.png" />
              <div class="p-top__event__status__outer -voting">
                <div class="p-top__event__status">投票受付中</div>
                <time class="p-top__event__deadline" datetime="2021-05-31"
                  >2021/05/31 00:00まで</time
                >
              </div>
            </a>
          </article>
          <article class="p-top__event__item">
            <a class="p-top__event__link" href="./event/detail/">
              <time class="p-top__event__postdate" datetime="2021-05-08"
                >2021/05/08</time
              >
              <img src="@/assets/images/common/banner-event.png" />
              <div class="p-top__event__status__outer -votingends">
                <div class="p-top__event__status">投票終了</div>
                <time class="p-top__event__deadline" datetime="2021-05-31"
                  >2021/05/31 00:00まで</time
                >
              </div>
            </a>
          </article>
          <article class="p-top__event__item">
            <a class="p-top__event__link" href="./event/detail/">
              <time class="p-top__event__postdate" datetime="2021-05-08"
                >2021/05/08</time
              >
              <img src="@/assets/images/common/banner-event.png" />
              <div class="p-top__event__status__outer -finish">
                <div class="p-top__event__status">イベント終了</div>
                <time class="p-top__event__deadline" datetime="2021-05-31"
                  >2021/05/31 00:00まで</time
                >
              </div>
            </a>
          </article>
          <article class="p-top__event__item">
            <a class="p-top__event__link" href="./event/detail/">
              <time class="p-top__event__postdate" datetime="2021-05-08"
                >2021/05/08</time
              >
              <img src="@/assets/images/common/banner-event.png" />
              <div class="p-top__event__status__outer -voting">
                <div class="p-top__event__status">投票受付中</div>
                <time class="p-top__event__deadline" datetime="2021-05-31"
                  >2021/05/31 00:00まで</time
                >
              </div>
            </a>
          </article>
          <article class="p-top__event__item">
            <a class="p-top__event__link" href="./event/detail/">
              <time class="p-top__event__postdate" datetime="2021-05-08"
                >2021/05/08</time
              >
              <img src="@/assets/images/common/banner-event.png" />
              <div class="p-top__event__status__outer -voting">
                <div class="p-top__event__status">投票受付中</div>
                <time class="p-top__event__deadline" datetime="2021-05-31"
                  >2021/05/31 00:00まで</time
                >
              </div>
            </a>
          </article>
          <article class="p-top__event__item">
            <a class="p-top__event__link" href="./event/detail/">
              <time class="p-top__event__postdate" datetime="2021-05-08"
                >2021/05/08</time
              >
              <img src="@/assets/images/common/banner-event.png" />
              <div class="p-top__event__status__outer -voting">
                <div class="p-top__event__status">投票受付中</div>
                <time class="p-top__event__deadline" datetime="2021-05-31"
                  >2021/05/31 00:00まで</time
                >
              </div>
            </a>
          </article>
        </div>
      </section>
      <section class="p-top__news p-top__section">
        <div class="p-top__section__heading__outer">
          <h2 class="p-top__section__heading">ニュース</h2>
          <div class="p-top__section__more">
            <a class="p-top__section__more__button" href="./news/">More</a>
          </div>
        </div>
        <div class="p-top__news__list">
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
          <article class="p-top__news__item c-topics__item">
            <a class="c-topics__link" href="./news/detail/">
              <time class="c-topics__date" datetime="2021-01-01"
                >2021/01/01</time
              >
              <div class="c-topics__label -new">新着</div>
              <div class="c-topics__title">
                ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。ニュースタイトルが入ります。
              </div>
            </a>
          </article>
        </div>
      </section>
      <div class="p-top__signup">
        <a class="p-top__signup__button c-button" href="./signup/"
          ><span class="p-top__signup__button__emphasis">登録無料！</span
          >サインアップはこちらから</a
        >
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'Index',
}
</script>
