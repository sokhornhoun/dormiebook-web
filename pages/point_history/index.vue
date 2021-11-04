<template>
  <section class="p-pointHistory c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">ポイント履歴</h1>
      <ul class="p-pointHistory__list">
        <li
          v-for="(p, index) in pointHistories"
          :key="index"
          class="p-pointHistory__item"
        >
          <div class="p-pointHistory__label__outer">
            <div class="p-pointHistory__label -purchase">
              {{ getStatus(p.status) }}
            </div>
            <div class="p-pointHistory__label -success">
              {{ getState(p.state) }}
            </div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">
            {{ p.createdAt | simpleDateFormat('YYYY/MM/DD HH:mm') }}
          </time>
          <div
            v-if="p.status === 'Bet' || p.status === 'Withdrawal'"
            class="p-pointHistory__point"
          >
            - {{ p.targetPoint }} {{ $t('label.profile.pt') }}
          </div>
          <div v-else class="p-pointHistory__point">
            + {{ p.targetPoint }} {{ $t('label.profile.pt') }}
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
  name: 'PointHistory',
  middleware: ['auth'],
  data() {
    return {
      page: 1,
      limit: 6,
    }
  },
  fetch(ctx: Context): Promise<void> | void {
    const user: any = ctx.$auth.user
    ctx.store.dispatch('point_history/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 6, userId: user.id })
      },
    })
  },
  computed: {
    pointHistories() {
      return this.$store.getters['point_history/all']
    },
    pagination() {
      return this.$store.getters['point_history/pagination']
    },
  },
  methods: {
    async fetchPointHistories(page: number) {
      const user: any = this.$auth.user
      await this.$store.dispatch('point_history/all', {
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
