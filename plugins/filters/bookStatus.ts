import Vue from 'vue'
Vue.filter('status', (value: string) => {
  let statusJapan = ''
  switch (value) {
    case 'Draft':
      statusJapan = '下書き'
      break
    case 'Open':
      statusJapan = '投票受付中'
      break
    case 'Closed':
      statusJapan = '投票終了'
      break
    case 'Result':
      statusJapan = 'イベント終了'
      break
    case 'Canceled':
      statusJapan = 'イベントキャンセル'
      break
  }
  return statusJapan
})
