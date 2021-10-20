<template>
  <dl class="c-form__item">
    <dt class="c-form__title"> {{ label }} </dt>
    <dd class="c-form__body">
      <input v-model="textField" class="c-form-input" type="text" :name="name">
    </dd>
  </dl>
</template>

<script>
export default {
  name: 'MB-TextField',
  props: {
    value: {
      type: String,
      required: true
    },
    label: {
      type: String,
      default: ''
    },
    name: {
      type: String,
      default: 'password'
    }
  },
  computed: {
    textField: {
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

