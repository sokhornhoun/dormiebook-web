<template>
  <section class="p-event">
    <div class="c-pageTitle">
      <h1 class="c-pageTitle__heading cap_menu">ブック</h1>
    </div>
    <div class="c-pageContents l-container--middle p-book-section">
      <section v-if="newest.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >新着イベント
        </h2>
        <common-simple-slick
          id="book-newest"
          :key="`${slickKey}-${newest.length}`"
          class="p-event__list"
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
        </common-simple-slick>
      </section>
      <section v-if="nearestDeadline.length > 0" class="p-event__section">
        <h2 class="p-event__section__heading">
          <i
            class="p-event__section__heading__symbol -bet"
            aria-hidden="true"
          ></i
          >締め切りが近いイベント
        </h2>
        <common-simple-slick
          id="book-nearestDeadline"
          :key="`${slickKey}-${nearestDeadline.length}`"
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
        </common-simple-slick>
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
          id="book-bets"
          :key="`${slickKey}-${bets.length}`"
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

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'
import { Context } from '~/node_modules/@nuxt/types'
import mixinBook from '~/mixins/book'

@Component({
  mixins: [mixinBook],
})
export default class Book extends Vue {
  data() {
    return {
      slickKey: 0,
    }
  }

  fetch(ctx: Context) {
    const page = 1
    const limit = 30
    const now = new Date(
      ctx.$moment().format('YYYY/MM/DD HH:mm:ss Z')
    ).toISOString()
    ctx.store.dispatch('book/newest', {
      fn: (proxy: any) => {
        proxy.setParameters({ page, limit })
      },
    })
    ctx.store.dispatch('book/nearestDeadline', {
      fn: (proxy: any) => {
        proxy.setParameters({ page, limit, now })
      },
    })
    ctx.store.dispatch('book/bets', {
      fn: (proxy: any) => {
        proxy.setParameters({ page, limit, now })
      },
    })
  }

  get newest() {
    return this.$store.getters['book/newest']
  }

  get nearestDeadline() {
    return this.$store.getters['book/nearestDeadline']
  }

  get bets() {
    return this.$store.getters['book/bets']
  }
}
</script>
