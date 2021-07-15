<template>
  <v-sheet tile elevation="2">
    <div class="d-flex px-2 pt-2 mb-2">
      <div class="display-1">News</div>
      <v-spacer />
    </div>
    <v-divider />
    <v-data-table
      :headers="headers"
      :items="news"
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
      <template #[`item.id`]="{ item }">
        <span style="cursor: pointer" @click="showItem(item.id)">
          {{ item.id }}
        </span>
      </template>
      <template #[`item.tags`]="{ item }">
        <v-chip v-for="tags in item.tags" :key="tags" color="primary">
          {{ tags.name }}
        </v-chip>
      </template>
      <template #[`item.postedAt`]="{ item }">
        {{ item.postedAt | format('YYYY-MM-DD HH:mm') }}
      </template>
      <template #[`item.isDraft`]="{ item }">
        <v-icon v-if="item.isDraft" light> mdi-email-open </v-icon>
      </template>
      <template #[`item.action`]="{ item }">
        <v-row class="my-auto d-flex flex-nowrap">
          <nuxt-link
            class="px-1 text-decoration-none"
            :to="
              localePath({
                name: 'news-id',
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
  name: 'News',
  data() {
    return {
      page: 1,
      limit: 30,
      headers: [
        { text: 'News ID', value: 'id' },
        { text: 'Title', value: 'title' },
        { text: 'Tag', value: 'tags' },
        { text: 'Is Published', value: 'isPublished' },
        { text: 'Date of post', value: 'postedAt' },
        { text: 'Is Draft', value: 'isDraft' },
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
    ctx.store.dispatch('news/all', {
      fn: (proxy: any) => {
        proxy.setParameters({ page: 1, limit: 30 })
      },
    })
  },
  computed: {
    news() {
      return this.$store.getters['news/all']
    },
    pagination() {
      return this.$store.getters['news/pagination']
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
        this.fetchNews()
      },
      deep: true,
    },
  },
  methods: {
    async fetchNews() {
      await this.$store.dispatch('news/all', {
        fn: (proxy: any) => {
          proxy.setParameters({ page: this.page, limit: this.limit })
        },
      })
    },
    showItem(id: any) {
      this.$router.push(this.localePath({ name: 'news-id', params: { id } }))
    },
  },
})
</script>
