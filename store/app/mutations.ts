export default {
  /**
   * Theme and Layout
   */
  setGlobalTheme: (state: any, theme: string) => {
    // this.$vuetify.framework.theme.dark = theme === 'dark'
    state.globalTheme = theme
  },
  setRTL: (state: any, isRTL: boolean) => {
    // this.$vuetify.framework.rtl = isRTL
    state.isRTL = isRTL
  },
  setContentBoxed: (state: any, isBoxed: boolean) => {
    state.isContentBoxed = isBoxed
  },
  setMenuTheme: (state: any, theme: string) => {
    state.menuTheme = theme
  },
  setToolbarTheme: (state: any, theme: string) => {
    state.toolbarTheme = theme
  },
  setTimeZone: (state: any, zone: string) => {
    state.time.zone = zone
  },
  setTimeFormat: (state: any, format: string) => {
    state.time.format = format
  },
  setCurrency: (state: any, currency: string) => {
    state.currency = currency
  },
  setToolbarDetached: (state: any, isDetached: boolean) => {
    state.isToolbarDetached = isDetached
  },
}
