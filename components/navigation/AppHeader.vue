<template>
  <header class="l-header">
    <div class="l-header__inner">
      <input
        id="header-nav-check"
        class="l-header__nav__switch"
        type="checkbox"
      />
      <label class="l-header__menu__button" for="header-nav-check">
        <span class="l-header__menu__button__bar -top"></span>
        <span class="l-header__menu__button__bar -middle"></span>
        <span class="l-header__menu__button__bar -bottom"></span>
      </label>
      <h1 class="l-header__sitename">
        <a class="l-header__sitename__link" href="./">Boomar</a>
      </h1>
      <nav class="l-header__nav">
        <div class="l-header__nav__profile">
          <a class="l-header__nav__profile__link" href="./member_edit/">
            <img src="@/assets/images/common/picture-profile.png" />
            ユーザーネーム
          </a>
        </div>
        <ul class="l-header__nav__list">
          <li class="l-header__nav__item is-sp">
            <a v-if="!loggedIn" class="l-header__nav__link" href="../signup/">サインアップ</a>
          </li>
          <li class="l-header__nav__item">
            <a class="l-header__nav__link" href="./event/">イベント</a>
          </li>
          <li class="l-header__nav__item">
            <a class="l-header__nav__link" href="./news/">ニュース</a>
          </li>
          <li v-if="loggedIn" class="l-header__nav__item is-sp">
            <a class="l-header__nav__link" href="./deposit/">入金</a>
          </li>
          <li v-if="loggedIn" class="l-header__nav__item is-sp">
            <a class="l-header__nav__link" href="./payment/">出金</a>
          </li>
        </ul>
        <div v-if="loggedIn" class="l-header__nav__logout">
          <button class="c-button" type="button" @click="logout()">
            ログアウト
          </button>
        </div>
      </nav>
      <div v-if="loggedIn" class="l-header__button">
        <input
          id="header-member-check"
          class="l-header__member__check"
          type="checkbox"
        />
        <label class="l-header__member is-login" for="header-member-check">
          <a class="l-header__member__link" href="./member_edit/">
            <img src="@/assets/images/common/picture-profile.png" />
            ユーザーネーム
          </a>
        </label>
        <ul class="l-header__member__menu is-pc">
          <li class="l-header__member__menu__item">
            <a class="l-header__member__menu__link" href="./member_edit/"
              >プロフィール</a
            >
          </li>
          <li class="l-header__member__menu__item">
            <a class="l-header__member__menu__link" href="./deposit/">入金</a>
          </li>
          <li class="l-header__member__menu__item">
            <a class="l-header__member__menu__link" href="./payment/">出金</a>
          </li>
          <li class="l-header__member__menu__item">
            <a
              class="l-header__member__menu__link"
              href="./DUMMY"
              @click="logout()"
              >ログアウト</a
            >
          </li>
        </ul>
      </div>
      <div v-if="!loggedIn" class="l-header__button">
        <div class="l-header__login">
          <a class="l-header__login__link" href="../login/">ログイン</a>
        </div>
        <div class="l-header__member is-pc">
          <a class="l-header__member__link" href="../signup/">
            <img src="@/assets/images/common/picture-profile.png" />
            サインアップ
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'AppHeader',
  computed: {
    loggedIn() {
      return this.$auth.loggedIn
    },
  },
  methods: {
    async logout() {
      await this.$auth.logout()
      await this.$router.replace(this.localePath({ name: 'login' }))
    },
  },
})
</script>
