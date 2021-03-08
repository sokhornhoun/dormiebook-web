import Vue from 'vue'
import Component from 'vue-class-component'
import Validator from '@chantouchsek/validatorjs'
import { get } from 'lodash'
import { flatten, ObjectType } from '~/util'

@Component
export class Validation extends Vue {
  validateOnInput(this: any, payload?: ObjectType) {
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
        confirmedReverse: false,
        customMessages: { ...messages, ...vMessage },
        customAttributes: { ...attributes, ...vAttributes },
      }
      const validator = new Validator(options)
      if (validator.fails()) {
        this_.$errors.fill(validator.errors.all())
        return false
      }
      return true
    } catch (e) {}
  }

  public validate(this: any) {
    const data = this.getDataForValidator(this)
    const { rules = {} } = this.$data.validator
    return this.validateOnInput({ input: data, rules })
  }

  getDataForValidator(this: any) {
    const data = {}
    Object.keys(this.$options.computed).forEach((objKey) => {
      const value = this[objKey]
      Object.assign(data, {
        [objKey]: value,
      })
    })
    Object.assign(data, this.$data)
    return data
  }

  created(this: any) {
    const defaults = { watch: true, immediate: false }
    const this_ = this
    const { watch = true, immediate = false } = defaults
    const validator = this_.$data.validator
    const rulers = {}
    const inputs = {}
    if (validator && validator.rules) {
      const { rules = {} } = validator
      const data = this.getDataForValidator(this)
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
          { deep: true, immediate }
        )
      })
    }
  }

  beforeDestroy() {
    this.$errors.flush()
  }
}
