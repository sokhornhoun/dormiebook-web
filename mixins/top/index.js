import * as $ from '@/assets/js/libraries'
export default {
  mounted() {
    $('[data-js="hero-highlight"]').addClass('is-highlight')
    $('.p-top__hero').addClass('is-active')
    $('.p-top__hero__slider__picture').addClass('is-active')
  },
}
