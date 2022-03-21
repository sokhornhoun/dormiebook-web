<template>
  <footer class="l-footer">
    <div class="l-footer__inner">
      <nav class="l-footer__nav">
        <ul class="l-footer__nav__list cap_menu">
          <li class="l-footer__nav__item">
            <nuxt-link
              :to="localePath({ name: 'terms' })"
              class="l-footer__nav__link"
              >利用規約</nuxt-link
            >
          </li>
          <li class="l-footer__nav__item">
            <nuxt-link
              :to="localePath({ name: 'privacy' })"
              class="l-footer__nav__link"
              >プライバシーポリシー</nuxt-link
            >
          </li>
          <li class="l-footer__nav__item">
            <nuxt-link
              :to="localePath({ name: 'cookie' })"
              class="l-footer__nav__link"
              >クッキーポリシー</nuxt-link
            >
          </li>
          <li class="l-footer__nav__item">
            <nuxt-link
              :to="localePath({ name: 'company' })"
              class="l-footer__nav__link"
              >運営会社概要</nuxt-link
            >
          </li>
          <li class="l-footer__nav__item">
            <nuxt-link
              :to="localePath({ name: 'inquiry' })"
              class="l-footer__nav__link"
              >お問い合わせ(FAQ)</nuxt-link
            >
          </li>
        </ul>
      </nav>
      <div class="l-footer__floor">
        <div class="l-footer__logo">ロゴ</div>
        <div class="l-footer__copyright">&copy; 2021 Boomar</div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
}
</script>
