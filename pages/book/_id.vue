<template>
  <section class="p-event">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading cap_menu">ブック</h1>
    </div>
    <div class="c-pageContents l-container--middle">
      <article class="p-event__article">
        <h2 class="p-event__article__title">
          {{ detail.title }}
        </h2>
        <div class="p-event__article__info">
          <div class="book-date">
            <time class="p-event__article__date" datetime="2021-01-01">{{
              detail.postDate | simpleDateFormat('YYYY-MM-DD')
            }}</time>
          </div>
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
          <div v-if="!isDisplay()" class="p-event__article_title">
            {{ getTextResult(detail) }}
          </div>
          <form
            v-if="isDisplay()"
            class="p-event__article__bet__form p-event__article__bet__form_bet"
          >
            <div class="p-event__article__bet__form__button__outer">
              <b-button
                class="p-event__article__bet__form__button -betA"
                type="button"
                :disabled="!loggedIn && $waiting.is('create.A')"
                @click="actionBetA"
              >
                <template>
                  <pulse-loader
                    :loading="$waiting.is('create.A')"
                    size="16px"
                    class="v-loading"
                  ></pulse-loader>
                </template>
                BET<span class="p-event__article__bet__form__button__emphasis"
                  >A</span
                >
              </b-button>
            </div>
            <div>
              <MBTextField
                v-model="bet.betPoint"
                name="point"
                type="number"
                :placeholder="$t('label.book.point')"
                :error-messages="$errors.first('betPoint')"
                :disabled="
                  !loggedIn ||
                  $waiting.is('create.A') ||
                  $waiting.is('create.B')
                "
                class="p-event-text"
              />
            </div>
            <div class="p-event__article__bet__form__button__outer">
              <b-button
                class="p-event__article__bet__form__button -betB"
                type="button"
                :disabled="!loggedIn && $waiting.is('create.B')"
                @click="actionBetB"
              >
                <template>
                  <pulse-loader
                    :loading="$waiting.is('create.B')"
                    size="16px"
                    class="v-loading"
                  ></pulse-loader>
                </template>
                BET<span class="p-event__article__bet__form__button__emphasis"
                  >B</span
                >
              </b-button>
            </div>
          </form>
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'
import MBTextField from '~/components/MBTextField.vue'
import mixinBook from '~/mixins/book'
import mixinBet from '~/mixins/bet'

@Component({
  components: { MBTextField },
  mixins: [mixinBook, mixinBet],
})
export default class BookDetail extends Vue {
  async fetch(ctx: Context) {
    const { id } = ctx.params
    await ctx.store.dispatch('book/detail', id)
  }

  get detail() {
    return this.$store.getters['book/detail']
  }

  isDisplay() {
    return this.detail.status === 'Open'
  }

  loggedIn() {
    return this.$auth.loggedIn
  }
}
</script>
