<template>
  <div>
    <div id="google_translate_element"></div>
  </div>
</template>

<script>
export default {
  name: 'SimpleGoogleTranslate',
  mounted() {
    this.googleTranslateElementInit()
  },
  methods: {
    googleTranslateElementInit() {
      new google.translate.TranslateElement(
        {
          includedLanguages: 'en,ja,zh-CN',
          defaultLanguage: this.getDefaultBrowserLanguage(),
          layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        'google_translate_element'
      )
    },
    getDefaultBrowserLanguage() {
      const lang = window.navigator.language
      if (lang.startsWith('en')) {
        return 'en'
      } else if (lang.startsWith('ja')) {
        return 'ja'
      } else if (lang.startsWith('zh')) {
        return 'zh-CN'
      }
      return 'ja'
    },
  },
}
</script>

<style>
.translate__box {
  max-height: 42px;
}
.goog-te-gadget-simple {
  padding: 0 !important;
  line-height: 1.428571429;
  color: #555;
  vertical-align: middle;
  background-color: #fff;
  border: 1px solid #a5a5a599;
  border-radius: 4px;
  width: 100%;
  float: right;
  margin-top: -4px;
}
.goog-te-banner-frame.skiptranslate {
  display: none !important;
}
body {
  top: 0 !important;
}
.goog-te-gadget-icon {
  background: none !important;
  display: none;
}
.goog-te-gadget-simple .goog-te-menu-value {
  color: #000;
  font-size: 12px;
  font-family: 'Open Sans', sans-serif;
}
</style>
