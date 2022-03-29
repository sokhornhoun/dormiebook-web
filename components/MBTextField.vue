<template>
  <dl class="c-form__item">
    <dt class="c-form__title">{{ label }}</dt>
    <dd class="c-form__body">
      <input
        v-model="textField"
        class="c-form-input"
        :type="type"
        :name="name"
        :disabled="disabled"
        :placeholder="placeholder"
      />
      <div class="c-form__notes">{{ note }}</div>
    </dd>
    <dt
      v-if="errorMessages"
      class="c-form__title c-form__title-smg"
      style="color: red"
    >
      {{ errorMessages }}
    </dt>
  </dl>
</template>

<script>
export default {
  name: 'MBTextField',
  props: {
    value: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: 'text',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: '',
    },
    placeholder: {
      type: String,
      default: '',
    },
    name: {
      type: String,
      default: 'password',
    },
    errorMessages: {
      type: String,
      default: '',
    },
    note: {
      type: String,
      default: '',
    },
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
