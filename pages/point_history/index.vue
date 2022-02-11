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
            <div class="p-pointHistory__purchase">
              <div class="p-pointHistory__label -purchase">
                {{ getTransactionState(p.status) }}
              </div>
            </div>
            <div class="p-pointHistory__status">
              <div class="p-pointHistory__label -success">
                {{ getTransactionStatus(p.state) }}
              </div>
            </div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">
            {{ p.createdAt | simpleDateFormat('YYYY/MM/DD HH:mm') }}
          </time>
          <div
            v-if="p.status === 'Bet' || p.status === 'Withdrawal'"
            class="p-pointHistory__point"
          >
            - {{ p.targetPoint | simpleFormatCurrency }}
            {{ $t('label.profile.pt') }}
          </div>
          <div v-else class="p-pointHistory__point">
            + {{ p.targetPoint | simpleFormatCurrency }}
            {{ $t('label.profile.pt') }}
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
import mixinHistory from '~/mixins/history'

@Component({
  middleware: ['auth'],
  mixins: [mixinHistory],
})
export default class PointHistory extends Vue {
  async fetch(ctx: Context): Promise<void> {
    const user: any = ctx.$auth.user
    await ctx.store.dispatch('point_history/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 10, userId: user.id })
      },
    })
  }

  get pointHistories() {
    return this.$store.getters['point_history/all']
  }

  get pagination() {
    return this.$store.getters['point_history/pagination']
  }

  async fetchPointHistories(page: number) {
    const user: any = this.$auth.user
    await this.$store.dispatch('point_history/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page, limit: 10, userId: user.id })
      },
    })
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    })
  }
}
</script>
