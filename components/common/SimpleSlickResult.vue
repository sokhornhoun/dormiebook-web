<template>
  <div id="simple-slick-result">
    <slot></slot>
  </div>
</template>

<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'SimpleSlickResult',
  mounted() {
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
            settings: 'slick',
          },
        ],
      })
  },
}
</script>
