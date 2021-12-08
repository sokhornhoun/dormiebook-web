export default {
  login: {
    login: 'ログイン',
    identifier: 'メールアドレス / ユーザ名 ',
    password: 'パスワード',
  },
  reminder: {
    title: 'パスワード忘れ',
    email: 'メールアドレス',
  },
  password_reset: {
    title: 'パスワードリセット',
    password: 'パスワード',
    confirmPassword: 'パスワード(確認)',
    node: '注釈が入ります。注釈が入ります。',
  },
  signup: {
    title: 'サインアップ',
    username: 'ユーザー名',
    email: 'メールアドレス',
    password: 'パスワード',
    confirmPassword: 'パスワード(確認)',
  },
  profile: {
    title: 'メンバー情報編集',
    username: 'ユーザー名',
    email: 'メールアドレス',
    password: 'パスワード',
    point: '所持ポイント',
    point_his: 'ポイント履歴',
    wallet: 'ウォレット',
    currency: '通貨',
    address: 'ウォレットアドレス',
    add_wallet: 'ウォレットを追加',
    update: '更新',
    pt: 'ポイント',
    bet_his: 'ベット履歴',
  },
  book: {
    point: 'BETポイント',
    state: {
      draft: '下書き',
      open: '投票受付中',
      closed: '投票締め切り',
      result: '結果発表',
      canceled: '投票中止',
    },
    textStatus: {
      canceled: 'このブックはキャンセルされました。',
      closed: 'このブックは締め切られました。',
    },
    textResult: {
      win: '{item_name_of_winner}への予想が当たり、{won_point}ポイントを獲得しました。',
      lost: '{item_name_of_winner}への予想が正解です。',
    },
  },
  history: {
    transaction: {
      deposit: '購入',
      withdrawal: '出金',
      bet: 'ベット',
      win_reward: '勝利報酬',
      bonus: 'ボーナス',
      refund: '返金',
    },
    status: {
      successfully: '成功',
      failure: '失敗',
      processing: '処理中',
    },
    result: {
      win: '当たり',
      lose: '外れ',
      discuss: '相談させて',
    }
  },
}
