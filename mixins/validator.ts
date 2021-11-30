import Validator from '@chantouchsek/validatorjs'
import { get } from 'lodash'
import { flatten, ObjectType } from '@/util/objects'

export default {
  created(this: any) {
    const defaults = { watch: false, immediate: false }
    const this_ = this
    const { watch = false, immediate = false } = defaults
    const validator = this_.$data.validator
    const rulers = {}
    const inputs = {}
    if (validator && validator.rules) {
      const { rules = {} } = validator
      const data = this.getDataForValidator()
      Object.entries(flatten(data)).forEach(([path, _]) => {
        const validations = get(rules, path)
        if (validations === undefined || !watch) return
        this_.$watch(
          path,
          (value: string) => {
            Object.assign(rulers, { [path]: validations })
            Object.assign(inputs, { [path]: value })
            this_.validateOnInput({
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
  },
  methods: {
    validateOnInput(this: any, payload?: ObjectType) {
      const { input, rules } = payload || {}
      const this_ = this
      const {
        messages: vMessage,
        attributes: vAttributes,
      } = this_.$data.validator
      const locale = this_.$i18n.locale || 'en'
      try {
        const lang = require(`~/lang/${locale}`)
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
        const validator = new Validator(options)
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
    },
    validate(this: any) {
      const data = this.getDataForValidator()
      const { rules = {} } = this.$data.validator
      return this.validateOnInput({ input: data, rules })
    },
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
    },
  },
}
