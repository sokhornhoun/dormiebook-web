<template>
  <div>
    <vue-ctk-date-time-picker
      id="postDate"
      v-model="date"
      :label="label"
      type="text"
      class="date-start"
      format="YYYY/MM/DD HH:mm"
      formatted="YYYY/MM/DD HH:mm"
    ></vue-ctk-date-time-picker>
    <div v-if="errorMessages" style="color: red">
      {{ errorMessages }}
    </div>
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
    errorMessages: {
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
