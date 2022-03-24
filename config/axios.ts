export default {
  proxy: true, // process.env.PROXY,
  debug: process.env.NODE_ENV !== 'production',
  // browserBaseURL: process.env.PROXY_URI,
  // credentials: true,
  // prefix: `/${process.env.PROXY_URI}/`,
  headers: {
    common: {
      Accept: 'application/json;api.v=1',
    },
  },
}
