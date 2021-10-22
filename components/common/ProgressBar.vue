<template>
  <div class="progress-bar">
    <div class="info">
      <label>{{label}}</label>
      <label class="percentage">{{percentage}}%   </label>
    </div>
    <div class="background-bar"></div>
    <transition appear @before-appear="beforeEnter" @after-appear="enter">
      <div class="tracker-bar"></div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'ProgressBar',
  props: {
    value: {
      type: Number,
      required: true
    },
    label: {
      type: String,
      default: ''
    }
  },
  computed: {
    percentage: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      },
    }
  },
  methods: {
    beforeEnter (el) {
      el.style.width = 0
    },
    enter (el) {
      el.style.width = `${this.percentage}%`
      el.style.transition = `width 1s linear`
    }
  },
}
</script>

<style lang="scss">
  $greydark: #c0cac9;
  $black: #333;
  $screen: #eff3f4;
  $pink:  #ff298a;
  $grey: #dedfe0;


  #app {
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    text-align    : center;
    vertical-align: middle;
    height: 100vh;
  }
  .container {
    width: 400px;
    height: 90px;
    display: inline-grid;
    align-items: center;
  }

  .active {
    label {
      color: $pink !important;
    }
    .tracker-bar {
      background: $pink !important;
    }
  }
  .progress-bar {
    width: 100%;
    label {
      color: grey;
    }

    .info {
      font-size: 17px;
      justify-content: space-between;
      display: flex;
      color: grey;
      text-transform: uppercase;

      .percentage {
        font-weight: bolder;
      }
    }

    .background-bar {
      background: #ccc;
      width: 100%;
      height: 5px;
    }

    .tracker-bar {
      background: grey;
      height: 5px;
      width: 0;
      transition: width 0.5s linear;
      margin-top: -5px;
    }
  }
</style>
