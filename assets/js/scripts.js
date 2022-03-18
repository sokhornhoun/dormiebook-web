'use strict'
;(function ($) {
  $(function () {
    /* SPメニュー開閉
     ***************************************/
    if ($('.l-header__nav__switch').prop('checked')) {
      $('.l-header').addClass('is-open')
      $('body').addClass('is-lock')
    }

    /***************************************/

    /* スライダー(slickslider)
     ***************************************/

    $('[data-js="slick"]').not('.slick-initialized').slick({
      autoplay: true,
      infinite: true,
      arrows: true,
      dots: true,
    })
    /***************************************/

    /* トップページ イベントスライダー
     ***************************************/

    $(window).on('load resize', function () {
      $('[data-js="event-slider"]')
        .not('.slick-initialized')
        .slick({
          autoplay: true,
          infinite: true,
          arrows: true,
          dots: false,
          slidesToShow: 3,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: 110,
          variableWidth: true,
          responsive: [
            {
              breakpoint: 768,
              settings: 'unslick',
            },
          ],
        })
    })
    /***************************************/

    /* イベントページ スライダー
     ***************************************/

    $(window).on('load resize', function () {
      $('[data-js="event-page-slider"]')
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
              settings: 'unslick',
            },
          ],
        })
    })
    /***************************************/

    /* ページTOPへ
     ***************************************/

    var showFlag = false
    var pageTop = $('[data-js="pageTop"]')
    pageTop.click(function () {
      $('body,html').animate(
        {
          scrollTop: 0,
        },
        500
      )
      return false
    })
    /***************************************/

    /* モーダル
     ***************************************/
    // 画面内の特定のボタンを押下したらモーダルを開く

    $(document).on('click', '[data-js="modal-open"]', function () {
      var modalNum = $(this).attr('data-modal')
      var modalContent = $('[data-modal-content="' + modalNum + '"]')
      modalContent.addClass('is-active')
      $('body').addClass('is-overflow-y')
      modalOpen()
    }) // モーダル内の特定のボタンを押下したらモーダルを閉じる

    $(document).on('click', '[data-js="modal-apply"]', function () {
      modalClose()
    }) // モーダル閉じるボタン

    $(document).on(
      'click',
      '.c-modal__bg,[data-js="modal-close"]',
      function () {
        modalClose()
      }
    ) // モーダル表示

    function modalOpen() {
      $('.c-modal__bg').fadeIn(function () {
        $('.c-modal__contents').fadeIn()
      })
    } // モーダル非表示

    function modalClose() {
      $('.c-modal__contents').fadeOut(function () {
        $('.c-modal__bg').fadeOut()
        $('body').removeClass('is-overflow-y')
        $('.is-active[data-js="modal-contents"]').removeClass('is-active')
      })
    }
    /***************************************/

    /* モーダル
     ***************************************/
    // 画面内の特定のボタンを押下したらモーダルを開く

    $(document).on('click', '[data-js="loading-open"]', function () {
      $('body').addClass('is-overflow-y')
      $('.c-modal__bg').fadeIn(function () {
        $('.c-modal__contents--loading').fadeIn()
      })
    })
    /****************************************/

    /* タブ
     ***************************************/

    $('[data-js="change-tab"]').on('click', function () {
      var tabNum = $(this).attr('data-tab')
      var tabContent = $('[data-tab-content="' + tabNum + '"]') // タブナビを活性化

      $('[data-js="change-tab"]').removeClass('is-active')
      $(this).addClass('is-active') // タブの高さを指定

      tabContent.css('height', tabContent.height() + 'px') // タブの切替

      $('.c-tab__content').removeClass('is-active')
      tabContent.addClass('is-active')
    })
    initTabContentHeight()

    function initTabContentHeight() {
      var tabNum = $('[data-js="change-tab"].is-active').attr('data-tab')
      var tabContent = $('[data-tab-content="' + tabNum + '"]') // タブナビを活性化

      $(this).addClass('is-active') // タブの高さを指定

      tabContent.css('height', tabContent.height() + 'px') // タブの切替

      $('.c-tab__content').removeClass('is-active')
      tabContent.addClass('is-active')
    }
    /****************************************/

    /* アコーディオン
     ***************************************/

    $('[data-js="accordion-toggle"]').on('click', function () {
      if ($(this).closest('[data-js="accordion-box"]').hasClass('is-active')) {
        $(this).closest('[data-js="accordion-box"]').removeClass('is-active')
      } else {
        $(this).closest('[data-js="accordion-box"]').addClass('is-active')
      }
    })
    /****************************************/

    $('[data-js="toggle-globalNav"]').on('click', function () {
      var gnav = $(this).closest('.c-globalNav')

      if (gnav.hasClass('is-active')) {
        gnav.removeClass('is-active')
      } else {
        gnav.addClass('is-active')
      }

      $(this).closest('.c-globalNav__body').toggle()
    })
    /* スムーススクロール
     ***************************************/

    var offsetY = 0
    var time = 500
    $('a[href*="#"]').on('click', function () {
      if ($(this)[0].hash) {
        anchorScroll($(this)[0].hash)
      }
    })

    if (location.hash) {
      anchorScroll(location.hash)
    }

    function anchorScroll(scrollTarget) {
      scrollTarget = $(scrollTarget)
      if (!scrollTarget.length) return
      var scrollTargetY = scrollTarget.offset().top + offsetY
      $('html,body').animate(
        {
          scrollTop: scrollTargetY,
        },
        time,
        'swing'
      )
      return false
    }
    /****************************************/
    // トップ MVハイライト

    $(window).on('load', function () {
      $('[data-js="hero-highlight"]').addClass('is-highlight')
      $('.p-top__hero').addClass('is-active')
      $('.p-top__hero__slider__picture').addClass('is-active')
    }) // イベント詳細

    var betAcnt = 0
    var betAcnt_ubound = $('[data-js="betA-counter"]').attr('data-cnt')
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
    var betBcnt = 0
    var betBcnt_ubound = $('[data-js="betB-counter"]').attr('data-cnt')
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
    $(window).on('load', function () {
      $('.p-event__article__bet__guage').addClass('is-start')
    })
  })
})(jQuery)
