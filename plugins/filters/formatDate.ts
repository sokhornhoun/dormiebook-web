import Vue from 'vue'
import { format, parseISO, fromUnixTime } from 'date-fns'
import ja from 'date-fns/locale/ja'
export default () => {
  Vue.filter('formatDate', (value: any, filterFormat?: string) => {
    let date
    if (typeof value === 'string') date = parseISO(value)
    else if (typeof value === 'number') date = fromUnixTime(value)
    else return ''

    return format(date, filterFormat || 'yyyy-MMM-dd hh:mm:ss a', {
      locale: ja,
    })
  })
}
