import { isString } from 'lodash'
import { addDays, format, addYears, subYears } from 'date-fns'
export class DateUtil {
  static format(date: any, template = 'yyyy-MM-dd') {
    if (isString(date)) {
      date = new Date(Date.parse(date))
    }
    return format(date, template)
  }

  static nextDay(nextDay = 1) {
    return addDays(new Date(), nextDay)
  }

  static nextDate(nextYear = 0) {
    return addYears(new Date(), nextYear)
  }

  static prevDate(prevYear = 0) {
    return subYears(new Date(), prevYear)
  }
}
