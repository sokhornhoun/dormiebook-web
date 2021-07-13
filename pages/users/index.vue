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
      class="elevation-1"
      :footer-props="{
        pagination: pagination,
        itemsPerPageOptions: [30, 50, 100, -1],
        itemsPerPageText: 'Rows per page',
        disablePagination: this.$errors.processing,
        disableItemsPerPage: this.$errors.processing,
        itemsPerPageAllText: 'All',
      }"
      fixed-header
      height="calc(100vh - 350px)"
      calculate-widths
      loading-text="Loading..."
    >
      <template #[`item.action`]="{ item }">
        <v-row class="my-auto d-flex flex-nowrap">
          <nuxt-link
            class="px-1 text-decoration-none"
            :to="
              localePath({
                name: 'users-id',
                params: { id: item.id },
              })
            "
          >
            <v-icon size="18">mdi-eye</v-icon>
          </nuxt-link>
        </v-row>
      </template>
    </v-data-table>
  </v-sheet>
</template>

<script lang="ts">
import Vue from 'vue'
import { Context } from '@nuxt/types'

export default Vue.extend({
  name: 'Users',
  data() {
    return {
      page: 1,
      limit: 30,
      headers: [
        { text: 'User ID', value: 'id' },
        { text: 'E-mail', value: 'email' },
        { text: 'Username', value: 'username' },
        { text: 'Nickname', value: 'nickname' },
        { text: 'PaidDorm', value: 'points' },
        { text: 'FreeDorm', value: 'freePoints' },
        {
          text: 'Actions',
          sortable: false,
          value: 'action',
          class: 'text-no-wrap',
          width: '6%',
        }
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
  },
  watch: {
    options: {
      handler(this: any, options) {
        const { page, itemsPerPage} = options
        if (this.limit === itemsPerPage && this.page === page)
          return
        this.limit = itemsPerPage
        this.page = page
        this.fetchUsers()
      },
      deep: true,
    },
  },
  methods: {
    async fetchUsers() {
      await this.$store.dispatch('user/all', {
        fn: (proxy: any) => {
          proxy
            .setParameters({
              page: this.page,
              limit: this.limit
            })
        }
      })
    }
  }
})
</script>
