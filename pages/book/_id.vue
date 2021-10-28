<template>
  <section class="p-event">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading">イベント</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <article class="p-event__article">
        <h2 class="p-event__article__title">
          イベント名が入ります。イベント名が入ります。
        </h2>
        <div class="p-event__article__info">
          <time class="p-event__article__date" datetime="2021-01-01"
            >2021/01/01</time
          >
        </div>
        <div class="p-event__article__body">
          <p>
            テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。
          </p>
        </div>
        <div class="p-event__article__bet">
          <div class="p-event__article__bet__item">
            <div class="p-event__article__bet__item__picture">
              <img src="http://placehold.jp/ccc/1050x590.png" />
            </div>
            <div class="p-event__article__bet__item__picture">
              <img src="http://placehold.jp/eee/eee/1050x590.png" />
            </div>
          </div>
          <div class="p-event__article__bet__guage__outer">
            <div
              class="p-event__article__bet__guage -betA"
              data-js="betA-counter"
              data-cnt="40"
            >
              <div class="p-event__article__bet__guage__label">
                <span
                  class="p-event__article__bet__guage__label__counter"
                ></span
                >%
              </div>
            </div>
            <div
              class="p-event__article__bet__guage -betB"
              data-js="betB-counter"
              data-cnt="60"
            >
              <div class="p-event__article__bet__guage__label">
                <span
                  class="p-event__article__bet__guage__label__counter"
                ></span
                >%
              </div>
            </div>
          </div>
          <dl class="p-event__article__bet__total">
            <dt class="p-event__article__bet__total__title">TOTAL BET</dt>
            <dd class="p-event__article__bet__total__display">$000,000,000</dd>
          </dl>
          <div class="p-event__article__bet__period">2021/05/31 23:59</div>
          <form class="p-event__article__bet__form">
            <div class="p-event__article__bet__form__button__outer">
              <button
                class="p-event__article__bet__form__button -betA"
                type="button"
              >
                BET<span class="p-event__article__bet__form__button__emphasis"
                  >A</span
                >
              </button>
            </div>
            <div class="p-event__article__bet__form__button__outer">
              <button
                class="p-event__article__bet__form__button -betB"
                type="button"
              >
                BET<span class="p-event__article__bet__form__button__emphasis"
                  >B</span
                >
              </button>
            </div>
          </form>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'EventDetail',
  mounted() {
    var betAcnt = 0;
    var betAcnt_ubound = $('[data-js="betA-counter"]').attr('data-cnt');
    $({
      count: betAcnt
    }).animate({
      count: betAcnt + betAcnt_ubound
    }, {
      duration: 2600,
      easing: 'swing',
      progress: function progress() {
        $('[data-js="betA-counter"]').find('.p-event__article__bet__guage__label__counter').text(Math.ceil(this.count));
      }
    });
    var betBcnt = 0;
    var betBcnt_ubound = $('[data-js="betB-counter"]').attr('data-cnt');
    $({
      count: betBcnt
    }).animate({
      count: betBcnt + betBcnt_ubound
    }, {
      duration: 2600,
      easing: 'swing',
      progress: function progress() {
        $('[data-js="betB-counter"]').find('.p-event__article__bet__guage__label__counter').text(Math.ceil(this.count));
      }
    });
    $('[data-js="betA-counter"]').css('width', betAcnt_ubound + '%');
    $('[data-js="betB-counter"]').css('width', betBcnt_ubound + '%');
    $('.p-event__article__bet__guage').addClass('is-start');
  }
}
</script>
