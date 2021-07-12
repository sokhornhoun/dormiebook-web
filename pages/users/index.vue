<template>
  <v-sheet tile elevation="2">
    <div class="d-flex px-2 pt-2 mb-2">
      <div class="display-1">List Users</div>
      <v-spacer />
    </div>
    <v-divider />
    <v-data-table
      :headers="headers"
      :items="users"
      :options.sync="options"
      :server-items-length="pagination.total"
      :page="pagination.page"
      :items-per-page="pagination.limit"
      :footer-props="{
        itemsPerPageOptions: [30, 50, 100, -1]
      }"
      fixed-header
      height="calc(100vh - 350px)"
      calculate-widths
      loading-text="Loading..."
    ></v-data-table>
  </v-sheet>
</template>

<script lang="ts">
import Vue from 'vue'
import { Context } from '@nuxt/types'

export default Vue.extend({
  name: 'Users',
  data() {
    return {
      headers: [
        { text: 'User ID', value: 'id' },
        { text: 'E-mail', value: 'email' },
        { text: 'Username', value: 'username' },
        { text: 'Nickname', value: 'nickname' },
        { text: 'PaidDorm', value: 'points' },
        { text: 'FreeDorm', value: 'freePoints' },
      ],
      options: {}
    }
  },
  fetch(ctx: Context): Promise<void> | void {
    ctx.store.dispatch('user/all', {
      fn: (proxy: any) => {
        proxy
          .setParameters({
            page: 1,
            limit: 30
          })
      }
    })
  },
  computed: {
    users() {
      return this.$store.getters['user/all']
    },
    pagination() {
      return this.$store.getters['user/pagination']
    }
  }
})
</script>
