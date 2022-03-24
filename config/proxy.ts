export default {
  /* WARNING: proxy doesn't work with nuxt generate,
  * @see https://jamesdonnelly.dev/blog/using-axios-proxy-with-nuxt
  * **/
  '/api/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/api/': '' },
  },
  '/api.v1/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/api.v1/': '' },
  },
  '/v1/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/v1/': '' },
  },
  '/Boomar-assets/': {
    target: `${process.env.PROXY_API_URL}/upload/file`,
    pathRewrite: { '^/Boomar-assets/': '' },
  },
  '/images.v1/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/images.v1/': '/Boomar-assets' },
  }
}
