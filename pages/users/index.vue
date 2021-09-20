<template>
  <v-card>
    <v-card-title>
      Users
      <v-spacer />
      <v-btn
        :to="localePath({ name: 'user-create' })"
        class="mx-2"
        fab
        small
        dark
        color="indigo"
      >
        <v-icon dark> mdi-plus </v-icon>
      </v-btn>
    </v-card-title>
    <v-divider />
    <v-data-table
      :headers="headers"
      :items="users"
      :server-items-length="pagination.total"
      :items-per-page.sync="limit"
      :page.sync="currentPage"
      :options.sync="options"
      :footer-props="{
        itemsPerPageOptions: [30, 50, 100, -1],
      }"
      :loading="recordLoading"
      loading-text="Loading..."
      class="v-data-table elevation-1"
    >
      <template #[`item.id`]="{ item }">
        <a @click="showItem(item.id)">{{ item.id }}</a>
      </template>
      <template v-slot:[`item.action`]="{ item }">
        <v-icon
          color="error"
          left
        >
          mdi-delete
        </v-icon>
      </template>
    </v-data-table>
  </v-card>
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
        },
      ],
      options: {},
    }
  },
  fetch(ctx: Context): Promise<void> | void {
    ctx.store.dispatch('user/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 30 })
      },
    })
  },
  computed: {
    users() {
      return this.$store.getters['user/all']
    },
    pagination() {
      return this.$store.getters['user/pagination']
    },
  },
  watch: {
    options: {
      handler(this: any, options: any) {
        const { page, itemsPerPage } = options
        if (this.limit === itemsPerPage && this.page === page) {
          return
        }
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
          proxy.setParameters({ page: this.page, limit: this.limit })
        },
      })
    },
    showItem(id: any) {
      this.$router.push(this.localePath({ name: 'users-id', params: { id } }))
    },
  },
})
</script>
