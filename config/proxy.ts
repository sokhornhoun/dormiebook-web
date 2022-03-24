export default {
  '/api/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/api/': '' },
    ws: false,
    changeOrigin: true,
  },
  '/api.v1/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/api.v1/': '' },
    ws: false,
    changeOrigin: true,
  },
  '/v1/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/v1/': '' },
    ws: false,
    changeOrigin: true,
  },
  '/Boomar-assets/': {
    target: `${process.env.PROXY_API_URL}/upload/file`,
    pathRewrite: { '^/Boomar-assets/': '' },
    ws: false,
    changeOrigin: true,
  },
  '/images.v1/': {
    target: process.env.PROXY_API_URL,
    pathRewrite: { '^/images.v1/': '/Boomar-assets' },
    ws: false,
    changeOrigin: true,
  }
}
