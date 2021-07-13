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
              <v-col> {{detail.id}} </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                E-mail
              </v-col>
              <v-col> {{detail.email}} </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                Username
              </v-col>
              <v-col> {{detail.username}} </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                Role
              </v-col>
              <v-col> {{detail.role}} </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                User icon
              </v-col>
              <v-col cols="3">
                <v-avatar>
                  <img :src="detail.icon" :alt="detail.icon" />
                </v-avatar>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                Nickname
              </v-col>
              <v-col> {{detail.nickname}} </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                Nickname
              </v-col>
              <v-col> {{detail.nickname}} </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                PaidPoint
              </v-col>
              <v-col> {{detail.points}} </v-col>
            </v-row>
            <v-row>
              <v-col cols="3">
                FreePoint
              </v-col>
              <v-col> {{detail.freePoints}} </v-col>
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
