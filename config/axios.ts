export default {
  // proxy: process.env.PROXY,
  debug: process.env.NODE_ENV !== 'production',
  headers: {
    common: {
      Accept: 'application/json;api.v=1',
    },
  },
}
