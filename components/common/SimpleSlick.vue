<template>
  <div id="simple-slick">
    <slot></slot>
  </div>
</template>

<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'SimpleSlick',
  mounted() {
    $('#simple-slick')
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
