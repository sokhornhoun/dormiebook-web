import Vue from 'vue'
import currency from 'currency.js'

Vue.filter('simpleFormatCurrency', function (value: any, precision = 3) {
  return new currency(value, { precision }).value
})
