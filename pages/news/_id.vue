<template>
  <v-row>
    <v-col>
      <v-card>
        <v-card-title>News Detail</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="3"> News ID </v-col>
            <v-col> {{ detail.id }} </v-col>
          </v-row>
          <v-row>
            <v-col cols="3"> Title</v-col>
            <v-col> {{ detail.title }} </v-col>
          </v-row>
          <v-row>
            <v-col cols="3"> Tag </v-col>
            <v-col>
              <div v-for="tags in detail.tags" :key="tags" class="custom-tag">
                {{ tags.name }}
              </div>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="3"> Is Published </v-col>
            <v-col> {{ detail.isPublished }} </v-col>
          </v-row>
          <v-row>
            <v-col cols="3">Date of post </v-col>
            <v-col> {{ detail.postedAt | format('YYYY-MM-DD HH:mm') }} </v-col>
          </v-row>
          <v-row>
            <v-col cols="3"> Is Draft </v-col>
            <v-col> {{ detail.isDraft }} </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="custom-action">
          <v-btn class="ma-2" tile color="primary">
            <v-icon left> mdi-pencil </v-icon>
            Edit
          </v-btn>
          <v-btn class="ma-2" tile color="error">
            <v-icon left> mdi-delete </v-icon>
            Delete
          </v-btn>
          <v-btn class="ma-2" tile color="info" dark @click="back">
            <v-icon left> mdi-arrow-left </v-icon>
            Return
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script lang="ts">
import Vue from 'vue'
import { Context } from '@nuxt/types'
export default Vue.extend({
  name: 'NewsDetail',
  fetch(ctx: Context): Promise<void> | void {
    const { id } = ctx.params
    ctx.store.dispatch('news/detail', id)
  },
  computed: {
    detail() {
      return this.$store.getters['news/detail']
    },
  },
  methods: {
    back() {
      this.$router.back()
    },
  },
})
</script>
