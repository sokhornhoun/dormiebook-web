<template>
    <v-row>
      <v-col>
        <v-card>
          <v-card-title>User Detail</v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="3">
                User ID
              </v-col>
              <v-col> User 001 </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
</template>

<script lang="ts">
  import Vue from 'vue'
  import { Context } from '@nuxt/types'
  export default Vue.extend({
    name: 'UserDetail',
    fetch(ctx: Context): Promise<void> | void {
      const { id } = ctx.params
      console.log(id)
      ctx.store.dispatch('user/detail', id)
    },
    computed: {
      detail() {
        return this.$store.getters['user/detail']
      }
    }
  })
</script>
