<template>
  <v-menu
    ref="menu"
    v-model="menu"
    close-on-content-click
    transition="scale-transition"
    offset-y
  >
    <template #activator="{ on }">
      <v-text-field
        ref="input"
        :label="label"
        readonly
        hide-details
        :value="year"
        dense
        outlined
        reverse
        v-on="on"
      ></v-text-field>
    </template>
    <v-date-picker
      ref="picker"
      v-model="date"
      reactive
      show-current
      :min="min"
      :max="max"
      no-title
    >
    </v-date-picker>
  </v-menu>
</template>
<script>
import { DateUtil } from '~/util'

export default {
  name: 'YearPicker',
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
      modal: false,
      min: DateUtil.prevDate(100).toISOString(),
      max: DateUtil.nextDate().toISOString(),
      date: '',
    }
  },
  computed: {
    year: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      },
    },
  },
  watch: {
    menu(val) {
      val && this.$nextTick(() => (this.$refs.picker.activePicker = 'YEAR'))
    },
    date(value) {
      this.year = DateUtil.format(value, 'yyyy')
    },
  },
}
</script>
