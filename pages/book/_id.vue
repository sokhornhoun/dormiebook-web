<template>
  <section class="p-event">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading">ブック詳細</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <article class="p-event__article">
        <h2 class="p-event__article__title">
          {{ detail.title }}
        </h2>
        <div class="p-event__article__info">
          <time class="p-event__article__date" datetime="2021-01-01">{{
            detail.postDate | simpleDateFormat('YYYY-MM-DD')
          }}</time>
          <div class="p-news_tags">
            <div class="p-news__article__label c-topics__label -new">
              {{ getStatus(detail.status) }}
            </div>
          </div>
        </div>
        <div class="p-event__article__body">
          <p>
            {{ detail.description }}
          </p>
        </div>
        <div class="p-event__article__bet">
          <div class="p-event__article__bet__item">
            <div class="p-event__article__bet__item__picture">
              <img :src="detail.itemA" width="532px" height="299px" />
            </div>
            <div class="p-event__article__bet__item__picture">
              <img :src="detail.itemB" width="532px" height="299px" />
            </div>
          </div>
          <div
            v-if="detail.numberOfParticipants > 0"
            class="p-event__article__bet__guage__outer"
          >
            <div
              class="p-event__article__bet__guage -betA"
              data-js="betA-counter"
              :data-cnt="detail.oddOfItemA"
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
              :data-cnt="detail.oddOfItemB"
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
            <dd class="p-event__article__bet__total__display">
              {{ detail.totalBetAmount }}
            </dd>
          </dl>
          <div class="p-event__article__bet__period">
            締切日時
            {{ detail.deadline | simpleDateFormat('YYYY-MM-DD HH:mm') }}
          </div>
          <div v-if="isDisplayText" class="p-event__article_title">
            {{ getTextStatus(detail.status) }}
          </div>
          <div v-if="isRewardDistributed" class="p-event__article_title">
            {{ getTextResult(detail.status) }}
          </div>
          <form
            v-if="loggedIn && isDisplay"
            class="p-event__article__bet__form p-event__article__bet__form_bet"
          >
            <div class="p-event__article__bet__form__button__outer">
              <button
                class="p-event__article__bet__form__button -betA"
                type="button"
                :disabled="!loggedIn"
                @click="actionBetA"
              >
                BET<span class="p-event__article__bet__form__button__emphasis"
                  >A</span
                >
              </button>
            </div>
            <div>
              <MBTextField
                v-model="bet.betPoint"
                name="point"
                type="number"
                :placeholder="$t('label.book.point')"
                :error-messages="$errors.first('betPoint')"
                :disabled="!loggedIn"
                class="p-event-text"
              />
            </div>
            <div class="p-event__article__bet__form__button__outer">
              <button
                class="p-event__article__bet__form__button -betB"
                type="button"
                :disabled="!loggedIn"
                @click="actionBetB"
              >
                BET<span class="p-event__article__bet__form__button__emphasis"
                  >B</span
                >
              </button>
            </div>
          </form>
          <form
            v-else-if="!loggedIn"
            class="p-event__article__bet__form p-event__article__bet__form_bet"
          >
            <div class="p-event__article__bet__form__button__outer">
              <button
                class="p-event__article__bet__form__button -betA"
                type="button"
                :disabled="!loggedIn"
                @click="actionBetA"
              >
                BET<span class="p-event__article__bet__form__button__emphasis"
                  >A</span
                >
              </button>
            </div>
            <div>
              <MBTextField
                v-model="bet.betPoint"
                name="point"
                type="number"
                :placeholder="$t('label.book.point')"
                :error-messages="$errors.first('betPoint')"
                :disabled="!loggedIn"
                class="p-event-text"
              />
            </div>
            <div class="p-event__article__bet__form__button__outer">
              <button
                class="p-event__article__bet__form__button -betB"
                type="button"
                :disabled="!loggedIn"
                @click="actionBetB"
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
import { notifyException } from '~/util'
import MBTextField from '~/components/MBTextField.vue'
import mixinBook from '~/mixins/book'
export default {
  name: 'EventDetail',
  components: { MBTextField },
  mixins: [mixinBook],
  async asyncData(ctx) {
    const { id } = ctx.params
    await ctx.store.dispatch('book/detail', id)
  },
  data() {
    return {
      bet: {
        bookId: '',
        selection: '',
        betPoint: '',
      },
    }
  },
  computed: {
    loggedIn() {
      return this.$auth.loggedIn
    },
    detail() {
      return this.$store.getters['book/detail']
    },
    isDisplay() {
      return this.detail.status === 'Open'
    },
    isDisplayText() {
      return (
        this.detail.status === 'Closed' || this.detail.status === 'Canceled'
      )
    },
    isRewardDistributed() {
      return this.detail.isRewarded
    }
  },
  mounted() {
    this.animateProcessItem()
    if (this.isDisabled) {
      document.getElementsByClassName('not-allowA')[0].style.cursor =
        'not-allowed'
      document.getElementsByClassName('not-allowB')[0].style.cursor =
        'not-allowed'
    }
  },
  methods: {
    async actionBetA() {
      if (!this.loggedIn) {
        notifyException('Login is required')
        return
      }
      this.bet.selection = 'A'
      await this.actionBet()
    },
    async actionBetB() {
      if (!this.loggedIn) {
        notifyException('Login is required')
        return
      }
      this.bet.selection = 'B'
      await this.actionBet()
    },
    async actionBet() {
      this.bet.bookId = this.detail.id
      await this.$store.dispatch('book/betPoint', {
        json: this.bet,
      })
      this.animateProcessItem()
      this.bet.betPoint = ''
    },
    animateProcessItem() {
      const betAcnt = 0
      const betAcnt_ubound = $('[data-js="betA-counter"]').attr('data-cnt')
      $({
        count: betAcnt,
      }).animate(
        {
          count: betAcnt + betAcnt_ubound,
        },
        {
          duration: 2600,
          easing: 'swing',
          progress: function progress() {
            $('[data-js="betA-counter"]')
              .find('.p-event__article__bet__guage__label__counter')
              .text(Math.ceil(this.count))
          },
        }
      )
      const betBcnt = 0
      const betBcnt_ubound = $('[data-js="betB-counter"]').attr('data-cnt')
      $({
        count: betBcnt,
      }).animate(
        {
          count: betBcnt + betBcnt_ubound,
        },
        {
          duration: 2600,
          easing: 'swing',
          progress: function progress() {
            $('[data-js="betB-counter"]')
              .find('.p-event__article__bet__guage__label__counter')
              .text(Math.ceil(this.count))
          },
        }
      )
      $('[data-js="betA-counter"]').css('width', betAcnt_ubound + '%')
      $('[data-js="betB-counter"]').css('width', betBcnt_ubound + '%')
      $('.p-event__article__bet__guage').addClass('is-start')
      if ((parseFloat(betAcnt_ubound) && parseFloat(betBcnt_ubound)) > 0) {
        $('.-betA').addClass('custom-progress')
        $('.-betB').addClass('custom-progress-betB')
      } else {
        $('.p-event__article__bet__guage').addClass('custom-progress-two')
      }
    },
  },
}
</script>
