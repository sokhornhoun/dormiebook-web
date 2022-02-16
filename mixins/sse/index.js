import { notifySuccess } from '~/util'
export default {
  mounted() {
    if (this.$config.sse) {
      this.forceLogout()
    }
  },
  methods: {
    forceLogout() {
      const es = new EventSource(
        `${this.$config.apiUrl}/blacklist/notification`
      )
      es.onmessage = async ({ data }) => {
        if (this.$auth.loggedIn) {
          const user = this.$auth.user
          if (user.id === data) {
            notifySuccess({
              text:
                'お客様のアカウントがブロックされました。サポートについては、管理者にご連絡ください。',
            })
            await this.$auth.logout()
            await this.$router.replace(this.localePath({ name: 'login' }))
          }
        }
      }
    },
  },
}
