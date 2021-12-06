<template>
  <div :id="id">
    <slot></slot>
  </div>
</template>

<script>
import * as $ from '@/assets/js/libraries'
export default {
  name: 'SimpleSlick',
  props: {
    id: {
      type: String,
      default: 'simple-slick',
    },
    responsive: {
      type: Array,
      default: () => [
        {
          breakpoint: 600,
          settings: {
            infinite: true,
            arrows: true,
            dots: false,
            slidesToShow: 1,
            slidesToScroll: 1
          }
        },
      ],
    }
  },
  mounted() {
    this.initSlick()
    window.addEventListener('orientationchange', this.handleOrientationChange)
  },
  methods: {
    initSlick() {
      $(`#${this.id}`)
        .not('.slick-initialized')
        .slick({
          autoplay: false,
          infinite: true,
          arrows: true,
          dots: false,
          slidesToShow: 3,
          slidesToScroll: 1,
          variableWidth: true,
          responsive: this.responsive,
        })
    },
    handleOrientationChange() {
      const orientation = window.screen.orientation.type
      if (orientation === 'portrait-primary') {
        this.slickKey += 1
      } else if (orientation === 'landscape-primary') {
        this.slickKey -= 1
      }
    },
  },
}
</script>
