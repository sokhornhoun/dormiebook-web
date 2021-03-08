<template>
  <v-menu
    ref="menu"
    v-model="menu"
    :close-on-content-click="false"
    transition="scale-transition"
    offset-y
  >
    <template #activator="{ on }">
      <v-text-field
        ref="input"
        :label="label"
        readonly
        hide-details
        :value="time"
        dense
        outlined
        v-on="on"
      ></v-text-field>
    </template>
    <v-time-picker
      ref="picker"
      v-model="time"
      format="24hr"
      :landscape="$vuetify.breakpoint.smAndUp"
      ampm-in-title
    ></v-time-picker>
  </v-menu>
</template>
<script>
export default {
  name: 'TimePicker',
  props: {
    label: {
      type: String,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      menu: false,
    }
  },
  computed: {
    time: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      },
    },
  },
}
</script>
