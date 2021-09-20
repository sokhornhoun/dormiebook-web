<template>
  <v-card>
    <v-card-title>
      News
      <v-spacer />
      <v-btn
        :to="localePath({ name: 'news-create' })"
        class="mx-2"
        fab
        small
        dark
        color="indigo"
      >
        <v-icon dark> mdi-plus </v-icon>
      </v-btn>
    </v-card-title>
    <v-card-text>
      <user-search />
    </v-card-text>
    <v-data-table
      :headers="headers"
      :items="news"
      :options.sync="options"
      :server-items-length="pagination.total"
      :page="pagination.page"
      :items-per-page="pagination.limit"
      class="v-data-table elevation-1"
      :footer-props="{
        itemsPerPageOptions: [30, 50, 100, -1],
      }"
      loading-text="Loading..."
    >
      <template #[`item.id`]="{ item }">
        <span style="cursor: pointer" @click="showItem(item.id)">
          {{ item.id }}
        </span>
      </template>
      <template #[`item.tags`]="{ item }">
        <v-chip v-for="(tags, index) in item.tags" :key="index" color="primary">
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
        <v-icon color="error" left> mdi-delete </v-icon>
      </template>
    </v-data-table>
  </v-card>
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
