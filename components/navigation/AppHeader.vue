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
              >{{ $t('menu.navbar.login') }}</nuxt-link
            >
          </li>
          <li v-if="!loggedIn" class="l-header__nav__item is-sp">
            <nuxt-link
              class="l-header__nav__link"
              :to="localePath({ name: 'signup' })"
            >
              {{ $t('menu.navbar.signup') }}</nuxt-link
            >
          </li>
          <li class="l-header__nav__item">
            <nuxt-link
              class="l-header__nav__link"
              :to="localePath({ name: 'book' })"
              @click="$forceUpdate"
              >{{ $t('menu.navbar.book') }}</nuxt-link
            >
          </li>
          <li class="l-header__nav__item">
            <nuxt-link
              class="l-header__nav__link"
              :to="localePath({ name: 'news' })"
              >{{ $t('menu.navbar.news') }}</nuxt-link
            >
          </li>
          <li v-if="loggedIn" class="l-header__nav__item is-sp">
            <nuxt-link
              :to="localePath({ name: 'deposit' })"
              class="l-header__nav__link"
              >{{ $t('menu.navbar.deposit') }}</nuxt-link
            >
          </li>
          <li v-if="loggedIn" class="l-header__nav__item is-sp">
            <nuxt-link
              :to="localePath({ name: 'withdrawal' })"
              class="l-header__nav__link"
              >{{ $t('menu.navbar.withdrawal') }}</nuxt-link
            >
          </li>
        </ul>
        <div v-if="loggedIn" class="l-header__nav__logout">
          <button class="c-button" type="button" @click="logout()">
            {{ $t('menu.navbar.logout') }}
          </button>
        </div>
      </nav>
      <div class="translate__box l-header__button l-header__member__link">
        <v-google-translate
          style="color: #ff3636"
          :default-language-code="defaultLanguageCode"
          :languages="languages"
          @select="googleTranslateSelectedHandler"
        />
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
              >{{ $t('menu.navbar.profile') }}</nuxt-link
            >
          </li>
          <li class="l-header__member__menu__item">
            <nuxt-link
              :to="localePath({ name: 'deposit' })"
              class="l-header__member__menu__link"
              >{{ $t('menu.navbar.deposit') }}</nuxt-link
            >
          </li>
          <li class="l-header__member__menu__item">
            <nuxt-link
              :to="localePath({ name: 'withdrawal' })"
              class="l-header__member__menu__link"
              >{{ $t('menu.navbar.withdrawal') }}</nuxt-link
            >
          </li>
          <li class="l-header__member__menu__item">
            <a class="l-header__member__menu__link" @click="logout()">{{
              $t('menu.navbar.logout')
            }}</a>
          </li>
        </ul>
      </div>
      <div v-if="!loggedIn" class="l-header__button">
        <div class="l-header__login is-pc">
          <nuxt-link
            :to="localePath({ name: 'login' })"
            class="l-header__login__link"
            >{{ $t('menu.navbar.login') }}</nuxt-link
          >
        </div>
        <div class="l-header__member is-pc">
          <nuxt-link
            :to="localePath({ name: 'signup' })"
            class="l-header__member__link"
            @click="closeMenuMobile"
          >
            <img src="@/assets/images/common/picture-profile.png" />
            {{ $t('menu.navbar.signup') }}
          </nuxt-link>
        </div>
      </div>
    </div>
  </header>
</template>
<script lang="ts">
import Vue from 'vue'
import VGoogleTranslate from 'v-google-translate'
Vue.use(VGoogleTranslate)
export default Vue.extend({
  name: 'AppHeader',
  data: () => ({
    defaultLanguageCode: 'ja',
    languages: [
      {
        code: 'ja',
        name: 'にほんご',
        cname: '日语',
        ename: 'Japanese',
      },
      {
        code: 'en',
        name: 'English',
        cname: '英语',
        ename: 'English',
      },
      {
        code: 'zh-CN',
        name: 'Chinese (Simplified)',
        cname: '中文 (简体)',
        ename: 'Chinese (Simplified)',
      },
      {
        code: 'zh-TW',
        name: 'Chinese (Traditional)',
        cname: '中文 (繁体)',
        ename: 'Chinese (Traditional)',
      },
    ],
  }),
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
  },
  methods: {
    async logout() {
      await this.$auth.logout()
      await this.$router.replace(this.localePath({ name: 'login' }))
    },
    closeMenu() {
      const closeId = document.getElementById(
        'header-member-check'
      ) as HTMLInputElement
      if (closeId !== null) {
        closeId.checked = false
      }
    },
    closeMenuMobile() {
      const closeId = document.getElementById(
        'header-nav-check'
      ) as HTMLInputElement
      if (closeId !== null) {
        closeId.checked = false
      }
    },
    googleTranslateSelectedHandler(language) {
      const { code } = language
      if (code === 'ja') {
        console.log(language)
      }
    },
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
</style>
