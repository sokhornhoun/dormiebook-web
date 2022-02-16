import * as $ from '@/assets/js/libraries'
import { notify, NotifyType } from '~/util'
export default {
  data() {
    return {
      bet: {
        bookId: '',
        selection: '',
        betPoint: '',
      },
    }
  },
  mounted() {
    this.animateProcessItem()
    if (this.isDisabled) {
      document.getElementsByClassName('not-allowA')[0].style.cursor =
        'not-allowed'
      document.getElementsByClassName('not-allowB')[0].style.cursor =
        'not-allowed'
    }
  },
  methods: {
    async actionBetA() {
      if (!this.loggedIn) {
        notify({ type: NotifyType.ERROR, text: 'Login is required' })
        return
      }
      this.bet.selection = 'A'
      await this.actionBet()
    },
    async actionBetB() {
      if (!this.loggedIn) {
        notify({ type: NotifyType.ERROR, text: 'Login is required' })
        return
      }
      this.bet.selection = 'B'
      await this.actionBet()
    },
    async actionBet() {
      try {
        this.bet.bookId = this.detail.id
        const status = await this.$store.dispatch('book/betPoint', {
          json: this.bet,
        })
        this.bet.betPoint = ''
        if (status === true) {
          await this.animateProcessItem()
        }
      } catch (e) {}
    },
    animateProcessItem() {
      const betAcnt = 0
      const betAcnt_ubound = $('[data-js="betA-counter"]').attr('data-cnt')
      $({
        count: betAcnt,
      }).animate(
        {
          count: betAcnt + betAcnt_ubound,
        },
        {
          duration: 2600,
          easing: 'swing',
          progress: function progress() {
            $('[data-js="betA-counter"]')
              .find('.p-event__article__bet__guage__label__counter')
              .text(Math.ceil(this.count))
          },
        }
      )
      const betBcnt = 0
      const betBcnt_ubound = $('[data-js="betB-counter"]').attr('data-cnt')
      $({
        count: betBcnt,
      }).animate(
        {
          count: betBcnt + betBcnt_ubound,
        },
        {
          duration: 2600,
          easing: 'swing',
          progress: function progress() {
            $('[data-js="betB-counter"]')
              .find('.p-event__article__bet__guage__label__counter')
              .text(Math.ceil(this.count))
          },
        }
      )
      $('[data-js="betA-counter"]').css('width', betAcnt_ubound + '%')
      $('[data-js="betB-counter"]').css('width', betBcnt_ubound + '%')
      $('.p-event__article__bet__guage').addClass('is-start')
      if ((parseFloat(betAcnt_ubound) && parseFloat(betBcnt_ubound)) > 0) {
        $('.-betA').addClass('custom-progress')
        $('.-betB').addClass('custom-progress-betB')
      } else {
        $('.p-event__article__bet__guage').addClass('custom-progress-two')
      }
    },
  },
}
