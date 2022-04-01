import Vue from 'vue'
import moment from 'moment'

Vue.filter(
  'simpleDateFormat',
  (value: string, format: string = 'YYYY/MM/DD') => {
    return moment(new Date(value)).format(format)
  }
)
