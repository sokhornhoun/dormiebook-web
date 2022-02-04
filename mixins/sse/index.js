export default {
  mounted() {
    this.forceLogout()
  },
  methods: {
    forceLogout() {
      const es = new EventSource(`http://localhost:8000/blacklist/notification`)
      es.onmessage = async ({ data }) => {
        console.log('UserId:', data);
        if (this.$auth.loggedIn) {
          const user = this.$auth.user
          if (user.id === data) {
            await this.$auth.logout()
            await this.$router.replace(this.localePath({ name: 'login' }))
          }
        }
      };
    }
  }
}
