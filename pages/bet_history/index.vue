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
        <button type="submit" class="bet-btn-search" @click="betSearch">
          検索
        </button>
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
              {{ p.book.status | status }}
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
import Vue from 'vue'
import { Context } from '@nuxt/types'
export default Vue.extend({
  name: 'BetHistory',
  middleware: ['auth'],
  data() {
    return {
      page: 1,
      limit: 10,
      fromDate: '',
      toDate: '',
    }
  },
  fetch(ctx: Context): Promise<void> | void {
    const userId = ctx.$auth.user ? ctx.$auth.user.id : ''
    ctx.store.dispatch('bet/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 10, userId, sort: 'createdAt', direction: 'ASC' })
      },
    })
  },
  computed: {
    betHistories() {
      return this.$store.getters['bet/all']
    },
    pagination() {
      return this.$store.getters['bet/pagination']
    },
    userId() {
      return this.$auth.user ? this.$auth.user.id : ''
    },
  },
  methods: {
    async fetchPointHistories(page: number) {
      await this.$store.dispatch('bet/all', {
        fn: (proxy: any) => {
          proxy.setParameters({ page, limit: this.limit, userId: this.userId, sort: 'createdAt', direction: 'ASC' })
        },
      })
      window.scrollTo(0, 0)
    },
    async betSearch() {
      await this.$store.dispatch('bet/all', {
        fn: (proxy: any) => {
          proxy.setParameters({
            page: 1,
            limit: this.limit,
            from: this.fromDate,
            to: this.toDate,
            userId: this.userId,
            sort: 'createdAt',
            direction: 'ASC',
          })
        },
      })
    },
    onBookDetail(id: any) {
      this.$router.push(this.localePath({ name: 'book-id', params: { id } }))
    },
    getResult(bet: any) {
      if (bet.betItem === bet.book.winner) {
        return '当たり'
      } else if (bet.betItem !== bet.book.winner) {
        return '外れ'
      } else {
        return '相談させて'
      }
    },
  },
})
</script>
<style>
.p-pointHistory__label__outer {
  width: 30%;
}
.bet-history-search {
  width: 100%;
  display: flex;
  margin-bottom: 3%;
}
.bet-btn-search {
  width: 10%;
  background-color: #ff8b7c;
  cursor: pointer;
  color: white;
  margin-left: 20px;
}
.bet-history-search .bet-search-form {
  width: 30%;
  float: left;
  margin-right: 20px;
}
.bet-history-search .bet-search-to {
  width: 30%;
  float: left;
}
.p-pointHistory__item .title {
  cursor: pointer;
  width: 25%;
}
.p-pointHistory__item .bet-amount {
  width: 17%;
}
.p-pointHistory__item .result {
  width: 10%;
}
.p-pointHistory__item .won-point {
  width: 17%;
}
</style>
