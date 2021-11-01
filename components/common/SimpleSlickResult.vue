<template>
  <div id="simple-slick-result">
    <slot></slot>
  </div>
</template>

<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'SimpleSlickResult',
  props: {
    slickSetting: {
      type: String,
      default: 'unslick',
    },
  },
  mounted() {
    this.initSlick()
  },
  methods: {
    initSlick() {
      $('#simple-slick-result')
        .not('.slick-initialized')
        .slick({
          autoplay: false,
          infinite: true,
          arrows: true,
          dots: false,
          slidesToShow: 3,
          slidesToScroll: 1,
          variableWidth: true,
          responsive: [
            {
              breakpoint: 768,
              settings: this.slickSetting,
            },
          ],
        })
    },
  },
}
</script>
