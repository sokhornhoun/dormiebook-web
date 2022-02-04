import { Component, Vue } from 'nuxt-property-decorator'

@Component
export default class extends Vue {
  forceLogout() {
    const es = new EventSource(`http://localhost:8000/blacklist/notification`)
    es.onmessage = ({ data }) => {
      console.log('New message', data);
      // await this.$auth.logout()
      // await this.$router.replace(this.localePath({ name: 'login' }))
    };
  }
}
