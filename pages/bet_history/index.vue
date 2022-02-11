<template>
  <section class="p-pointHistory c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">ベット履歴</h1>
      <div class="bet-history-search">
        <div class="bet-search-form">
          <common-date-time-picker
            id="fromDate"
            v-model="fromDate"
            label="対象日時 (FROM)"
          />
        </div>
        <div class="bet-search-to">
          <common-date-time-picker
            id="toDate"
            v-model="toDate"
            label="対象日時 (TO)"
          />
        </div>
        <b-button
          type="submit"
          class="bet-btn-search"
          :disabled="$waiting.is('create.loading')"
          @click="betSearch"
        >
          検索
          <template>
            <pulse-loader
              :loading="$waiting.is('create.loading')"
              size="16px"
            ></pulse-loader>
          </template>
        </b-button>
      </div>
      <ul class="p-pointHistory__list">
        <li
          v-for="(p, index) in betHistories"
          :key="index"
          class="p-pointHistory__item"
        >
          <div class="p-pointHistory__label__outer">
            <time
              class="p-pointHistory__date"
              datetime="2021-05-05"
              style="padding-right: 40px"
            >
              {{ p.createdAt | simpleDateFormat('YYYY/MM/DD') }}
            </time>
            <div class="p-pointHistory__label -success">
              {{ getStatus(p.book.status) }}
            </div>
          </div>
          <a
            class="p-pointHistory__point title"
            @click="onBookDetail(p.book.id)"
          >
            {{ p.book.title }}
          </a>
          <div class="p-pointHistory__point bet-amount">
            - {{ p.betAmount }} ポイント
          </div>
          <div class="p-pointHistory__point result">{{ getResult(p) }}</div>
          <div class="p-pointHistory__point won-point">
            + {{ p.wonPoint | simpleFormatCurrency }} 倍
          </div>
        </li>
      </ul>
      <div class="c-pager">
        <common-pagination
          :current-page="pagination.page"
          :per-page="pagination.limit"
          :records="pagination.total"
          @page-click="fetchPointHistories"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator'
import { Context } from '@nuxt/types'
import mixinBook from '~/mixins/book'

@Component({
  middleware: ['auth'],
  mixins: [mixinBook],
})
export default class BetHistory extends Vue {
  page = 1
  limit = 10
  fromDate = ''
  toDate = ''

  async fetch(ctx: Context): Promise<void> {
    const userId = ctx.$auth.user ? ctx.$auth.user.id : ''
    await ctx.store.dispatch('bet/all', {
      fn: (proxy: any) => {
        proxy.setParameters({
          page: 1,
          limit: 10,
          userId,
          sort: 'createdAt',
          direction: 'DESC',
        })
      },
    })
  }

  get betHistories() {
    return this.$store.getters['bet/all']
  }

  get pagination() {
    return this.$store.getters['bet/pagination']
  }

  get userId() {
    return this.$auth.user ? this.$auth.user.id : ''
  }

  async fetchPointHistories(page: number) {
    await this.$store.dispatch('bet/all', {
      fn: (proxy: any) => {
        proxy.setParameters({
          page,
          limit: this.limit,
          userId: this.userId,
          sort: 'createdAt',
          direction: 'DESC',
        })
      },
    })
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    })
  }

  async betSearch() {
    if (this.fromDate) {
      this.fromDate = new Date(
        this.$moment(this.fromDate).format('YYYY-MM-DD')
      ).toISOString()
    }
    if (this.toDate) {
      this.toDate = new Date(
        this.$moment(this.toDate).format('YYYY-MM-DD')
      ).toISOString()
    }
    await this.$store.dispatch('bet/all', {
      fn: (proxy: any) => {
        proxy.setParameters({
          page: 1,
          limit: this.limit,
          from: this.fromDate,
          to: this.toDate,
          userId: this.userId,
          sort: 'createdAt',
          direction: 'DESC',
        })
      },
    })
  }

  onBookDetail(id: any) {
    this.$router.push(this.localePath({ name: 'book-id', params: { id } }))
  }

  getResult(bet: any) {
    if (bet.book.status != 'Result') {
      return ''
    }
    if (bet.betItem === bet.book.winner) {
      return this.$i18n.t('label.history.result.win')
    } else if (bet.betItem !== bet.book.winner) {
      return this.$i18n.t('label.history.result.lose')
    } else {
      return this.$i18n.t('label.history.result.discuss')
    }
  }
}
</script>
