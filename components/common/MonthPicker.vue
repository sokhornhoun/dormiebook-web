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
        :value="month"
        dense
        outlined
        reverse
        v-on="on"
      ></v-text-field>
    </template>
    <v-date-picker
      ref="picker"
      v-model="date"
      class="month-picker"
      reactive
      show-current
      no-title
    ></v-date-picker>
  </v-menu>
</template>
<script>
import { DateUtil } from '~/util'

export default {
  name: 'MonthPicker',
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
      date: '',
    }
  },
  computed: {
    month: {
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
      val && this.$nextTick(() => (this.$refs.picker.activePicker = 'month'))
    },
    date(value) {
      this.month = DateUtil.format(value, 'MM')
    },
  },
}
</script>
<style lang="scss">
.month-picker {
  .v-date-picker-header {
    display: none;
    visibility: hidden;
  }
}
</style>
