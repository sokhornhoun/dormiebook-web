<template>
  <main class="l-main">
    <section class="p-memberEdit c-mypage l-container--middle">
      <div class="c-mypage__inner">
        <h1 class="c-mypage__heading">メンバー情報編集</h1>
        <form class="p-memberEdit__form" action="">
          <div class="p-memberEdit__basic">
            <div class="p-memberEdit__basic__picture">
              <img src="@/assets/images/common/picture-profile.png" />
              <label
                class="p-memberEdit__basic__picture__label"
                for="member_picture"
              >
                <input
                  id="member_picture"
                  class="p-memberEdit__basic__picture__input"
                  type="file"
                  aria-label="画像を選択する"
                />
              </label>
            </div>
            <div class="p-memberEdit__basic__list">
              <dl class="c-form__item">
                <dt class="c-form__title">ユーザー名</dt>
                <dd class="c-form__body">
                  <input
                    class="c-form-input"
                    type="text"
                    name="username"
                    placeholder="username"
                  />
                </dd>
              </dl>
              <dl class="c-form__item">
                <dt class="c-form__title">メールアドレス</dt>
                <dd class="c-form__body">
                  <input
                    class="c-form-input"
                    type="text"
                    name="mailaddress"
                    placeholder="sample@mail.com"
                  />
                </dd>
              </dl>
              <dl class="c-form__item">
                <dt class="c-form__title">パスワード</dt>
                <dd class="c-form__body">
                  <input class="c-form-input" type="password" name="password" />
                </dd>
              </dl>
            </div>
          </div>
          <dl class="p-memberEdit__form__item">
            <dt class="p-memberEdit__form__title">
              所持ポイント<br />
              <a
                class="p-memberEdit__form__title__link"
                href="../point_history/"
                >ポイント履歴</a
              >
            </dt>
            <dd class="p-memberEdit__form__body p-memberEdit__point">
              000,000,000 pt
            </dd>
          </dl>
          <dl class="p-memberEdit__form__item">
            <dt class="p-memberEdit__form__title">ウォレット</dt>
            <dd class="p-memberEdit__form__body">
              <dl class="p-memberEdit__form__input__outer c-form__item">
                <dt class="c-form__title">通貨</dt>
                <dd class="c-form__body">
                  <div class="c-form-pulldown__outer">
                    <select class="c-form-pulldown" name="currency">
                      <option></option>
                      <option value="1">ETH</option>
                      <option value="2">BTC</option>
                      <option value="3">USDT</option>
                    </select>
                  </div>
                </dd>
              </dl>
              <dl class="c-form__item">
                <dt class="c-form__title">ウォレットアドレス</dt>
                <dd class="c-form__body">
                  <input
                    class="c-form-input"
                    type="text"
                    name="walletaddress"
                    placeholder="walletaddress"
                  />
                  <button class="p-memberEdit__form__button" type="button">
                    ウォレットを追加
                  </button>
                </dd>
              </dl>
            </dd>
          </dl>
          <div class="c-button__outer">
            <button class="c-mypage__submit c-button" type="submit">
              更新
            </button>
          </div>
        </form>
      </div>
    </section>
  </main>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'ProfileDetail',
})
</script>
