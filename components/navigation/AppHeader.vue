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
        <nuxt-link
          :to="localePath({ name: 'index' })"
          class="l-header__sitename__link notranslate"
          >Boomar</nuxt-link
        >
      </h1>
      <nav class="l-header__nav" @click="closeMenuMobile">
        <div
          v-if="loggedIn"
          class="l-header__nav__profile"
          @click="closeMenuMobile"
        >
          <nuxt-link
            :to="localePath({ name: 'profile' })"
            class="l-header__nav__profile__link notranslate"
            ><img
              v-if="!profile.icon"
              src="@/assets/images/common/picture-profile.png"
            />
            <img v-if="profile.icon" :src="profile.icon" />
            {{ profile.username }}</nuxt-link
          >
        </div>
        <ul class="l-header__nav__list" @click="closeMenuMobile">
          <li v-if="!loggedIn" class="l-header__nav__item is-sp">
            <nuxt-link
              :to="localePath({ name: 'login' })"
              class="l-header__nav__link"
              >ログイン</nuxt-link
            >
          </li>
          <li v-if="!loggedIn" class="l-header__nav__item is-sp">
            <nuxt-link
              class="l-header__nav__link"
              :to="localePath({ name: 'signup' })"
            >
              サインアップ</nuxt-link
            >
          </li>
          <li class="l-header__nav__item">
            <nuxt-link
              class="l-header__nav__link"
              :to="localePath({ name: 'book' })"
              @click="$forceUpdate"
              >ブック</nuxt-link
            >
          </li>
          <li class="l-header__nav__item">
            <nuxt-link
              class="l-header__nav__link"
              :to="localePath({ name: 'news' })"
              >ニュース</nuxt-link
            >
          </li>
          <li v-if="loggedIn" class="l-header__nav__item is-sp">
            <nuxt-link
              :to="localePath({ name: 'deposit' })"
              class="l-header__nav__link"
              >入金</nuxt-link
            >
          </li>
          <li v-if="loggedIn" class="l-header__nav__item is-sp">
            <nuxt-link
              :to="localePath({ name: 'withdrawal' })"
              class="l-header__nav__link"
              >出金</nuxt-link
            >
          </li>
        </ul>
        <div v-if="loggedIn" class="l-header__nav__logout">
          <button class="c-button" type="button" @click="logout()">
            ログアウト
          </button>
        </div>
      </nav>
      <div>
        <div id="google_translate_element"></div>
      </div>
      <div v-if="loggedIn" class="l-header__button">
        <input
          id="header-member-check"
          class="l-header__member__check"
          type="checkbox"
        />
        <label class="l-header__member is-login" for="header-member-check">
          <nuxt-link
            :to="localePath({ name: 'profile' })"
            class="l-header__member__link notranslate"
          >
            <img
              v-if="!profile.icon"
              src="@/assets/images/common/picture-profile.png"
            />
            <img v-if="profile.icon" :src="profile.icon" />
            {{ profile.username }}
          </nuxt-link>
        </label>
        <ul
          id="header__member__menu"
          class="l-header__member__menu is-pc"
          @click="closeMenu"
        >
          <li class="l-header__member__menu__item">
            <nuxt-link
              :to="localePath({ name: 'profile' })"
              class="l-header__member__menu__link"
              >プロフィール</nuxt-link
            >
          </li>
          <li class="l-header__member__menu__item">
            <nuxt-link
              :to="localePath({ name: 'deposit' })"
              class="l-header__member__menu__link"
              >入金</nuxt-link
            >
          </li>
          <li class="l-header__member__menu__item">
            <nuxt-link
              :to="localePath({ name: 'withdrawal' })"
              class="l-header__member__menu__link"
              >出金</nuxt-link
            >
          </li>
          <li class="l-header__member__menu__item">
            <a class="l-header__member__menu__link" @click="logout()"
              >ログアウト</a
            >
          </li>
        </ul>
      </div>
      <div v-if="!loggedIn" class="l-header__button">
        <div class="l-header__login is-pc">
          <nuxt-link
            :to="localePath({ name: 'login' })"
            class="l-header__login__link"
            >ログイン</nuxt-link
          >
        </div>
        <div class="l-header__member is-pc">
          <nuxt-link
            :to="localePath({ name: 'signup' })"
            class="l-header__member__link"
            @click="closeMenuMobile"
          >
            <img src="@/assets/images/common/picture-profile.png" />
            サインアップ
          </nuxt-link>
        </div>
      </div>
    </div>
  </header>
</template>
<script lang="js">
import Vue from 'vue'
export default Vue.extend({
  name: 'AppHeader',
  computed: {
    loggedIn() {
      return this.$auth.loggedIn
    },
    user() {
      return this.$auth.user
    },
    profile() {
      return this.$store.getters['profile/detail']
    },
  },
  async mounted() {
    if (this.$auth.loggedIn) {
      await this.$store.dispatch('profile/detail')
    }
    this.googleTranslateElementInit()
  },
  methods: {
    async logout() {
      await this.$auth.logout()
      await this.$router.replace(this.localePath({ name: 'login' }))
    },
    closeMenu() {
      const closeId = document.getElementById(
        'header-member-check'
      )
        closeId.checked = false
    },
    closeMenuMobile() {
      const closeId = document.getElementById(
        'header-nav-check'
      )
        closeId.checked = false
    },
    googleTranslateElementInit() {
       new google.translate.TranslateElement({
           includedLanguages : 'en,ja,zh-CN',
           defaultLanguage: this.getDefaultBrowserLanguage(),
          layout: google.translate.TranslateElement.InlineLayout.SIMPLE
         }
       , 'google_translate_element')
    },
    getDefaultBrowserLanguage() {
      let lang = 'ja'
      const languages = window.navigator.languages
      if (languages.length) {
        lang = languages[0]
      }
      if (lang.startsWith('en')) {
        return 'en'
      } else if (lang.startsWith('ja')) {
        return 'ja'
      } else if (lang.startsWith('zh')) {
        return 'zh-CN'
      }
      return lang
    }
  },
})
</script>
<style>
.l-header__sitename a:hover {
  color: inherit;
  text-decoration: none;
}
.l-header__nav__item a:hover {
  text-decoration: none;
}
.translate__box {
  max-height: 42px;
}

.goog-te-gadget-simple {
  padding: 0 !important;
  line-height: 1.428571429;
  color: #555;
  vertical-align: middle;
  background-color: #fff;
  border: 1px solid #a5a5a599;
  border-radius: 4px;
  width: 100%;
  float: right;
  margin-top: -4px;
}
.goog-te-banner-frame.skiptranslate {
  display: none !important;
}
body {
  top: 0 !important;
}
.goog-te-gadget-icon {
  background: none !important;
  display: none;
}
.goog-te-gadget-simple .goog-te-menu-value {
  color: #000;
  font-size: 12px;
  font-family: 'Open Sans', sans-serif;
}
</style>
