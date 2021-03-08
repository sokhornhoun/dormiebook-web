<template>
  <v-card
    v-if="error.statusCode === 404"
    class="text-center w-full error-page pa-3"
  >
    <div class="display-2 mt-10">How did you get here?</div>
    <div class="mt-3 mb-6">
      Sorry we can't seem to find the page you're looking for.
    </div>
    <v-btn :to="localePath('/')" block large color="primary"
      >Send me Back</v-btn
    >
  </v-card>
  <v-card v-else class="text-center w-full error-page pa-3">
    <div class="display-2 mt-10">OOPS! Something went wrong here</div>
    <div class="mt-3 mb-10">Our experts are working to fix the issue.</div>
    <v-btn :to="localePath('/')" block large color="primary"
      >Send me back</v-btn
    >
  </v-card>
</template>

<script>
export default {
  layout: 'simple',
  props: {
    error: {
      type: Object,
      default: () => {},
    },
  },
}
</script>

<style scoped lang="scss">
.error-page {
  max-width: 500px;
}
</style>
