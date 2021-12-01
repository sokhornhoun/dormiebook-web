import { attempt, isError } from 'lodash'
import getStyle from '~/util/style'

export interface ObjectType {
  [x: string]: any
}
export function isArray(object: ObjectType) {
  return Object.prototype.toString.call(object) === '[object Array]'
}
export function flatten(obj: ObjectType) {
  const flattened: ObjectType = {}

  function recurse(current: ObjectType, property?: any) {
    if (!property && Object.getOwnPropertyNames(current).length === 0) {
      return
    }
    if (Object(current) !== current || Array.isArray(current)) {
      flattened[property] = current
    } else {
      let isEmpty = true
      for (const p in current) {
        isEmpty = false
        if (!Object.prototype.hasOwnProperty.call(current, p)) {
          continue
        }
        recurse(current[p], property ? property + '.' + p : p)
      }
      if (isEmpty) {
        flattened[property] = {}
      }
    }
  }

  if (obj) {
    recurse(obj)
  }
  return flattened
}
export function parseLodash(str = '') {
  return attempt(JSON.parse.bind(null, str)) || {}
}
export function isValidJson(str = '') {
  return !isError(parseLodash(str))
}
export function getOptions(userOptions: any) {
  let localeName = 'en'
  if (
    typeof userOptions.locale !== 'undefined' &&
    typeof userOptions.locale.name !== 'undefined'
  ) {
    localeName = userOptions.locale.name
  }
  return {
    slots: {
      header: {},
    },
    taskMapping: {
      id: 'id',
      start: 'start',
      label: 'label',
      duration: 'duration',
      progress: 'progress',
      type: 'type',
      style: 'style',
      collapsed: 'collapsed',
    },
    width: 0,
    height: 0,
    clientWidth: 0,
    outerHeight: 0,
    rowsHeight: 0,
    allVisibleTasksHeight: 0,
    scroll: {
      scrolling: false,
      dragXMoveMultiplier: 3, //*
      dragYMoveMultiplier: 2, //*
      top: 0,
      taskList: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
      },
      chart: {
        left: 0,
        right: 0,
        percent: 0,
        timePercent: 0,
        top: 0,
        bottom: 0,
        time: 0,
        timeCenter: 0,
        dateTime: {
          left: '',
          right: '',
        },
      },
    },
    scope: {
      //*
      before: 1,
      after: 1,
    },
    times: {
      timeScale: 60 * 1000,
      timeZoom: 17, //*
      timePerPixel: 0,
      firstTime: null,
      lastTime: null,
      firstTaskTime: 0,
      lastTaskTime: 0,
      totalViewDurationMs: 0,
      totalViewDurationPx: 0,
      stepDuration: 'day',
      steps: [],
    },
    row: {
      height: 24, //*
    },
    maxRows: 20, //*
    maxHeight: 0, //*
    chart: {
      grid: {
        horizontal: {
          gap: 6, //*
        },
      },
      progress: {
        width: 20, //*
        height: 6, //*
        pattern: true,
        bar: false,
      },
      text: {
        offset: 4, //*
        xPadding: 10, //*
        display: true, //*
      },
      expander: {
        type: 'chart',
        display: false, //*
        displayIfTaskListHidden: true, //*
        offset: 4, //*
        size: 18,
      },
    },
    taskList: {
      display: true, //*
      resizeAfterThreshold: true, //*
      widthThreshold: 75, //*
      columns: [
        {
          id: 0,
          label: 'ID',
          value: 'id',
          width: 40,
        },
      ],
      percent: 100, //*
      width: 0,
      finalWidth: 0,
      widthFromPercentage: 0,
      minWidth: 18,
      expander: {
        type: 'task-list',
        size: 16,
        columnWidth: 24,
        padding: 16,
        margin: 10,
        straight: false,
      },
    },
    calendar: {
      workingDays: [1, 2, 3, 4, 5], //*
      gap: 6, //*
      height: 0,
      strokeWidth: 1,
      hour: {
        height: 20, //*
        display: true, //*
        widths: [],
        maxWidths: { short: 0, medium: 0, long: 0 },
        formatted: {
          long: [],
          medium: [],
          short: [],
        },
        format: {
          long(date: any) {
            return date.format('HH:mm')
          },
          medium(date: any) {
            return date.format('HH:mm')
          },
          short(date: any) {
            return date.format('HH')
          },
        },
      },
      day: {
        height: 20, //*
        display: true, //*
        widths: [],
        maxWidths: { short: 0, medium: 0, long: 0 },
        format: {
          long(date: any) {
            return date.format('DD dddd')
          },
          medium(date: any) {
            return date.format('DD ddd')
          },
          short(date: any) {
            return date.format('DD')
          },
        },
      },
      month: {
        height: 20, //*
        display: true, //*
        widths: [],
        maxWidths: { short: 0, medium: 0, long: 0 },
        format: {
          short(date: any) {
            return date.format('MM')
          },
          medium(date: any) {
            return date.format("MMM 'YY")
          },
          long(date: any) {
            return date.format('MMMM YYYY')
          },
        },
      },
    },
    locale: {
      //*
      name: 'en',
      weekdays: 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split(
        '_',
      ),
      weekdaysShort: 'Sun_Mon_Tue_Wed_Thu_Fri_Sat'.split('_'),
      weekdaysMin: 'Su_Mo_Tu_We_Th_Fr_Sa'.split('_'),
      months: 'January_February_March_April_May_June_July_August_September_October_November_December'.split(
        '_',
      ),
      monthsShort: 'Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec'.split('_'),
      weekStart: 1,
      relativeTime: {
        future: 'in %s',
        past: '%s ago',
        s: 'a few seconds',
        m: 'a minute',
        mm: '%d minutes',
        h: 'an hour',
        hh: '%d hours',
        d: 'a day',
        dd: '%d days',
        M: 'a month',
        MM: '%d months',
        y: 'a year',
        yy: '%d years',
      },
      formats: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY HH:mm',
        LLLL: 'dddd, D MMMM YYYY HH:mm',
      },
      ordinal: (n: number) => {
        const s = ['th', 'st', 'nd', 'rd']
        const v = n % 100
        return `[${n}${s[(v - 20) % 10] || s[v] || s[0]}]`
      },
    },
    localeName,
  }
}
export function prepareStyle(userStyle: any) {
  let fontSize = '12px'
  let fontFamily = window
    .getComputedStyle(document.body)
    .getPropertyValue('font-family')
    .toString()
  if (typeof userStyle !== 'undefined') {
    if (typeof userStyle.fontSize !== 'undefined') {
      fontSize = userStyle.fontSize
    }
    if (typeof userStyle.fontFamily !== 'undefined') {
      fontFamily = userStyle.fontFamily
    }
  }
  return getStyle(fontSize, fontFamily)
}
export function isObject(item: any) {
  return (
    item &&
    typeof item === 'object' &&
    !Array.isArray(item) &&
    !(item instanceof HTMLElement) &&
    !(item instanceof CanvasRenderingContext2D) &&
    typeof item !== 'function'
  )
}
export function mergeDeep(target: any, ...sources: any[]): any {
  if (!sources.length) {
    return target
  }
  const source = sources.shift()
  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (typeof target[key] === 'undefined') {
          target[key] = {}
        }
        target[key] = mergeDeep(target[key], source[key])
      } else if (Array.isArray(source[key])) {
        target[key] = []
        for (const item of source[key]) {
          if (isObject(item)) {
            target[key].push(mergeDeep({}, item))
            continue
          }
          target[key].push(item)
        }
      } else {
        target[key] = source[key]
      }
    }
  }
  return mergeDeep(target, ...sources)
}
export function mergeDeepReactive(
  component: any,
  target: any,
  ...sources: any[]
): any {
  if (!sources.length) {
    return target
  }
  const source = sources.shift()
  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (typeof target[key] === 'undefined') {
          component.$set(target, key, {})
        }
        mergeDeepReactive(component, target[key], source[key])
      } else if (Array.isArray(source[key])) {
        component.$set(target, key, source[key])
      } else if (typeof source[key] === 'function') {
        if (!source[key].toString().includes('[native code]')) {
          target[key] = source[key]
        }
      } else {
        component.$set(target, key, source[key])
      }
    }
  }
  return mergeDeepReactive(component, target, ...sources)
}
export function notEqualDeep(
  left: any,
  right: any,
  cache = [],
  path = '',
): any {
  if (typeof right !== typeof left) {
    return { left, right, what: path + '.typeof' }
  } else if (Array.isArray(left) && !Array.isArray(right)) {
    return { left, right, what: path + '.isArray' }
  } else if (Array.isArray(right) && !Array.isArray(left)) {
    return { left, right, what: path + '.isArray' }
  } else if (Array.isArray(left) && Array.isArray(right)) {
    if (left.length !== right.length) {
      return { left, right, what: path + '.length' }
    }
    let what
    for (let index = 0, len = left.length; index < len; index++) {
      if (
        (what = notEqualDeep(
          left[index],
          right[index],
          cache,
          path + '.' + index,
        ))
      ) {
        return what
      }
    }
  } else if (isObject(left) && !isObject(right)) {
    return { left, right, what: path + '.isObject' }
  } else if (isObject(right) && !isObject(left)) {
    return { left, right, what: path + '.isObject' }
  } else if (isObject(left) && isObject(right)) {
    for (const key in left) {
      if (
        !Object.prototype.hasOwnProperty.call(left, key) ||
        !Object.prototype.propertyIsEnumerable.call(left, key)
      ) {
        continue
      }
      if (!Object.prototype.hasOwnProperty.call(right, key)) {
        return { left, right, what: path + '.' + key }
      }
      let what
      if (
        (what = notEqualDeep(left[key], right[key], cache, path + '.' + key))
      ) {
        return what
      }
    }
  } else if (left !== right) {
    return { left, right, what: path + '. !==' }
  }
  return false
}
