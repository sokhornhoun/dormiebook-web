<template>
  <div>
    <vue-ctk-date-time-picker
      id="postDate"
      v-model="date"
      :label="label"
      type="text"
      only-date
      :format="'YYYY/MM/DD'"
      :formatted="'YYYY/MM/DD'"
    ></vue-ctk-date-time-picker>
  </div>
</template>

<script>
export default {
  name: 'DateTimePicker',
  props: {
    value: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      default: '',
    },
  },
  computed: {
    date: {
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
