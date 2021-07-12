<template>
  <v-row align="center" justify="center">
    <v-col cols="12" sm="8" md="4">
      <v-card class="elevation-12">
        <v-toolbar dark flat>
          <v-toolbar-title>Login</v-toolbar-title>
        </v-toolbar>
        <v-card-text>
          <v-form>
            <v-text-field
              v-model="form.identifier"
              label="E-mail"
              name="email"
              prepend-icon="mdi-account"
              type="text"
              autocomplete="off"
              :error-messages="$errors.first('identifier')"
            />

            <v-text-field
              v-model="form.password"
              label="Password"
              name="password"
              prepend-icon="mdi-lock"
              type="password"
              autocomplete="off"
              :error-messages="$errors.first('password')"
            />
            <recaptcha />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-layout justify-center align-center>
            <v-btn
              :disabled="loading"
              class="ml-4"
              @click.prevent="authenticate"
            >
              <v-progress-circular
                v-if="loading"
                indeterminate
                color="red"
                size="20"
                class="mr-2"
              />
              Login
            </v-btn>
          </v-layout>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script lang="ts">
import Vue from 'vue'
import { isValidJson, notifyError, notifyException, parseLodash } from '~/util'
  export default Vue.extend({
    layout: 'empty',
    data () {
      return {
        loading: false,
        form: {
          identifier: '',
          password: '',
          token: ''
        }
      }
    },
    methods: {
      async authenticate() {
        try {
          this.loading = true
          this.form.token = await this.$recaptcha.getResponse()
          await this.$auth.loginWith('local', { data: this.form })
          await this.$router.push(this.localePath({ name: 'dashboard' }))
        } catch (e) {
          const response: any = {}
          if (isValidJson(e.request.response)) {
            Object.assign(response, parseLodash(e.request.response))
            if (response && response.errors) {
              this.$errors.fill(response.errors)
            }
          }
          if (e.request.status === 400) {
            notifyError({ text: this.$t('error.login') })
            return
          }
          notifyException(e)
        } finally {
          this.loading = false
        }
      }
    }
  })
</script>
