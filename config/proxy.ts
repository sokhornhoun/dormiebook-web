export default {
  '/api/': {
    target: process.env.API_URL,
    pathRewrite: { '^/api/': '' },
    ws: false,
  },
  '/api.v1/': {
    target: process.env.API_URL,
    pathRewrite: { '^/api.v1/': '/api/' },
    ws: false,
  },
  '/v1/': {
    target: process.env.API_URL,
    pathRewrite: { '^/v1/': '/api/' },
    ws: false,
  },
  '/Boomar-assets/': {
    target: `${process.env.API_URL}/upload/file`,
    pathRewrite: { '^/Boomar-assets/': '' },
    ws: false,
  },
  '/images.v1/': {
    target: process.env.API_URL,
    pathRewrite: { '^/images.v1/': '/Boomar-assets' },
    ws: false,
  }
}
