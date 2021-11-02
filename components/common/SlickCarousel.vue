<template>
  <div id="slick-carousel" :class="classList">
    <slot></slot>
  </div>
</template>

<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'SlickCarousel',
  props: {
    value: {
      type: Object,
      default: () => ({
        autoplay: true,
        infinite: true,
        arrows: true,
        dots: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        variableWidth: true,
        responsive: [
          {
            breakpoint: 768,
            settings: 'slick',
          },
        ],
      }),
    },
    classList: {
      type: String,
      default: 'p-event__list',
    },
  },
  computed: {
    setting: {
      get() {
        return this.value
      },
      set(value = {}) {
        this.$emit('input', value)
      },
    },
  },
  mounted() {
    $('#slick-carousel').not('.slick-initialized').slick(this.setting)
  },
}
</script>
