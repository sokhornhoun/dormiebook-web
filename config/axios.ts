export default {
  // proxy: process.env.PROXY,
  proxy: false,
  // baseURL: process.env.PROXY === 'true' ? '/api' : process.env.API_URL,
  baseURL: process.env.API_URL,
  debug: process.env.NODE_ENV !== 'production',
}
