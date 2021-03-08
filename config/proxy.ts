export default {
  '/api': {
    target: process.env.API_URL,
    pathRewrite: {
      '^/api': '',
    },
    ws: true,
  },
}
