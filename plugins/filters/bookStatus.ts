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

Vue.filter('pointState', (state: string) => {
  let statusJapan = ''
  switch (state) {
    case 'Deposit':
      statusJapan = '購入'
      break
    case 'Withdrawal':
      statusJapan = '出金'
      break
    case 'Bet':
      statusJapan = 'ベット'
      break
    case 'Win Reward':
      statusJapan = '勝利報酬'
      break
    case 'Bonus':
      statusJapan = 'ボーナス'
      break
    case 'Refund':
      statusJapan = '返金'
      break
  }
  return statusJapan
})
Vue.filter('transactionState', (state: string) => {
  let stateJapan = ''
  switch (state) {
    case 'Successfully':
      stateJapan = '成功'
      break
    case 'Failure':
      stateJapan = '失敗'
      break
    case 'Processing':
      stateJapan = '処理中'
      break
  }
  return stateJapan
})
