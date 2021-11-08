<template>
  <section class="p-pointHistory c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">ベット履歴</h1>
      <div class="bet-history-search">
        <button type="submit" class="bet-btn-search">検索</button>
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
      </div>
      <ul class="p-pointHistory__list">
        <li
          v-for="(p, index) in betHistories"
          :key="index"
          class="p-pointHistory__item"
        >
          <div class="p-pointHistory__label__outer">
            <time class="p-pointHistory__date" datetime="2021-05-05">
              {{ p.createdAt | simpleDateFormat('YYYY/MM/DD') }}
            </time>
            <div class="p-pointHistory__label -purchase">Type</div>
            <!--            <div class="p-pointHistory__label -success">-->
            <!--              {{ getState(p.state) }}-->
            <!--            </div>-->
          </div>
          <div class="p-pointHistory__point">{{ p.book.title }}</div>
          <div class="p-pointHistory__point">wonPoint</div>
          <div class="p-pointHistory__point">Result</div>
          <div class="p-pointHistory__point">Reward amount</div>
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
      limit: 6,
      fromDate: '',
      toDate: '',
    }
  },
  fetch(ctx: Context): Promise<void> | void {
    ctx.store.dispatch('bet/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 6 })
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
  },
  methods: {
    async fetchPointHistories(page: number) {
      const user: any = this.$auth.user
      await this.$store.dispatch('bet/all', {
        fn: (proxy: any) => {
          proxy.setParameters({ page, limit: 6, userId: user.id })
        },
      })
      window.scrollTo(0, 0)
    },
    getStatus(status: any) {
      let statusJapan = ''
      switch (status) {
        case 'Deposit':
          statusJapan = '購入'
          break
        case 'Withdrawal':
          statusJapan = '出金'
          break
        case 'Bet':
          statusJapan = 'ベット'
          break
        case 'Win Reward':
          statusJapan = '勝利報酬'
          break
        case 'Bonus':
          statusJapan = 'ボーナス'
          break
        case 'Refund':
          statusJapan = '返金'
          break
      }
      return statusJapan
    },
    getState(state: any) {
      let stateJapan = ''
      switch (state) {
        case 'Successfully':
          stateJapan = '成功'
          break
        case 'Failure':
          stateJapan = '失敗'
          break
        case 'Processing':
          stateJapan = '処理中'
          break
      }
      return stateJapan
    },
  },
})
</script>
<style>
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
  margin-right: 20px;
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
</style>
