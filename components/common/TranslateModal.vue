<template>
  <b-modal id="translate-modal" size="xl" hide-backdrop scrollable
    ><div id="google_translate_element" style="display: block"></div>
    <Translator :countries="countries" @on-country-click="hideModal"
  /></b-modal>
</template>

<script>
import { Translator } from 'vue-google-translate'
export default {
  name: 'TranslateModal',
  components: {
    Translator,
  },
  data() {
    return {
      countries: [
        {
          code: 'en|ja',
          title: 'Japanese',
        },
        {
          code: 'en|en',
          title: 'English',
        },
        {
          code: 'en|zh-CN',
          title: 'Chinese (Simplified)',
        },
      ],
    }
  },
  methods: {
    hideModal() {
      this.googleTranslateElementInit()
      this.$bvModal.hide('translate-modal')
    },
  },
}
</script>
