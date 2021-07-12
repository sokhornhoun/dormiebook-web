<template>
  <v-sheet tile elevation="2">
    <div class="d-flex px-2 pt-2 mb-2">
      <div class="display-1">List Users</div>
      <v-spacer />
    </div>
    <v-divider />
  </v-sheet>
</template>

<script lang="ts">
import Vue from 'vue'
import { Context } from '@nuxt/types'

export default Vue.extend({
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
    }
  }
})
</script>
