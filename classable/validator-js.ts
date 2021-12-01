import Vue from 'vue'
import { Component } from 'nuxt-property-decorator'
import { get, cloneDeep } from 'lodash'
import Validator from '@chantouchsek/validatorjs'
import { flatten, ObjectType } from '~/util/objects'

@Component({
  name: 'validator-js',
})
export default class ValidatorJs extends Vue {
  created() {
    const defaults = { watch: false, immediate: false }
    const this_ = this
    const { watch = true, immediate = false } = defaults
    const validator = this_.$data.validator
    const rulers = {}
    const inputs = {}
    if (validator && validator.rules) {
      const { rules = {} } = validator
      const data = this.$data
      Object.entries(flatten(data)).forEach(([path, _]) => {
        const validations = get(rules, path)
        if (validations === undefined || !watch) return
        this_.$watch(
          path,
          async (value: string) => {
            Object.assign(rulers, { [path]: validations })
            Object.assign(inputs, { [path]: value })
            await this_.validateOnInput({
              value,
              path,
              rules: rulers,
              input: inputs,
            })
          },
          { deep: true, immediate },
        )
      })
    }
  }

  validateOnInput(payload?: ObjectType) {
    const { input, rules } = payload || {}
    const this_ = this
    const {
      messages: vMessage,
      attributes: vAttributes,
    } = this_.$data.validator
    const locale = this_.$i18n.locale || 'en'
    try {
      const lang = require(`~/locales/${locale}`)
      const { attributes = {}, messages = {} } = lang.default
        ? lang.default
        : lang
      const options = {
        locale,
        rules,
        input,
        confirmedReverse: true,
        customMessages: { ...messages, ...vMessage },
        customAttributes: { ...attributes, ...vAttributes },
      }
      console.log(options)
      const validator = new Validator(options)
      console.log(validator)
      console.log(validator.errors.all())
      if (validator.fails()) {
        this_.$errors.fill(validator.errors.all())
        return false
      }
      this.$errors.flush()
      return true
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
    }
  }

  checkValidate(payload?: ObjectType) {
    if (!payload) {
      payload = {}
    }
    const data = cloneDeep(this.$data)
    const { validator } = data
    const { rules = {} } = validator
    const input = Object.assign(data, payload)
    console.log(rules)
    delete input.validator
    return this.validateOnInput({ input, rules })
  }
}
