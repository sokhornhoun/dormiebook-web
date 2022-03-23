import { notifySuccess } from '~/util'
export default {
  mounted() {
    if (this.$nuxt.context.env.SSE === 'true') {
      this.forceLogout()
    }
  },
  methods: {
    forceLogout() {
      const es = new EventSource(
        `${this.$axios.defaults.baseURL}/blacklist/notification`
      )
      es.onmessage = async ({ data }) => {
        if (this.$auth.loggedIn) {
          const user = this.$auth.user
          if (user.id === data) {
            setTimeout(() => {
              notifySuccess({
                text:
                  'お客様のアカウントがブロックされました。サポートについては、管理者にご連絡ください。',
              })
            }, 1000)
            await this.$auth.logout()
            await this.$router.replace(this.localePath({ name: 'login' }))
          }
        }
      }
    },
  },
}
